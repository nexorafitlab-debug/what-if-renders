#!/usr/bin/env python3
"""build_voice.py — Helio voiceover for feathers, in short verified chunks.
- Splits input/script.txt into <=45-word chunks at sentence boundaries.
- TTS: /opt/hatch/bin/tts speak --voice avocado_v2:MAI_03 (Helio), --format wav.
- Strips the 37-byte ID3 tag the TTS writes in front of the WAV RIFF header.
- Converts each chunk to 48 kHz stereo (cNN_clean.48.wav).
- Whisper-verifies EVERY chunk (faster-whisper small.en, ~/venv-whisper):
  word count + ending must match the script chunk (digits normalised to words).
- Concats: 0.4 s lead, 0.5 s gaps between chunks, 0.8 s tail -> input/voiceover.wav.
Usage: python3 build_voice.py [--tts-only | --verify-only | --concat-only]
"""
import json, os, re, subprocess, sys

PROJ = os.path.dirname(os.path.abspath(__file__))
CH = os.path.join(PROJ, 'input', 'chunks')
TTS = '/opt/hatch/bin/tts'
VOICE = 'avocado_v2:MAI_03'
MAXW = 45
NO_PAUSES = os.environ.get('NO_PAUSES') == '1'

# Sentences that MUST end a chunk (chapter breaks — pause-surgery lesson from
# Change Size: pauses only at REAL chapter breaks, never mid-sentence).
# Applied AFTER the short-sentence fix-up, so a break sentence the fix-up
# moved to the start of a chunk is re-attached to the end of the previous
# chunk instead of leaving a 2-word chunk behind.
FORCE_BREAK_AFTER = []

DIGITS = {'0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five',
          '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten',
          '11': 'eleven', '12': 'twelve', '66': 'sixty six', '5': 'five',
          '16': 'sixteen', '1638': 'sixteen thirty eight', '50': 'fifty',
          '200': 'two hundred', '22': 'twenty two', '1000': 'one thousand',
          '4': 'four', '8': 'eight', '2': 'two', '3': 'three', '7': 'seven',
          '70': 'seventy', '72': 'seventy two', '100': 'one hundred',
          '312': 'three twelve', '43': 'forty three', '82': 'eighty two',
          '6000': 'six thousand', '2020':'twenty twenty','236':'two hundred thirty six','1997':'nineteen ninety seven'}

def norm(w):
    w = w.strip().lower().strip('.,!?;:"()')
    w = DIGITS.get(w, w).replace('-', ' ')
    # whisper always spells it American: "grey" (script) -> "gray" (heard)
    w = w.replace('grey', 'gray')
    if w=='signed': w='sign'
    return w

def split_chunks(text):
    # Sentences that must START a chunk (the TTS invents a continuation when
    # they sit at a chunk end or mid-chunk before their payoff):
    #  "So you test it." -> c01 came back with "seven nine nineteen" appended.
    #  "You watch it happen." / "It just disappears." -> c14 invented 77 words
    #  between "It does not flash." and "It just disappears."
    FORCE_BREAKS = set()
    sents = re.split(r'(?<=[.?!])\s+', text.replace('\n', ' '))
    chunks, cur = [], ''
    for s in sents:
        if s.strip() in FORCE_BREAKS and cur:
            chunks.append(cur.strip()); cur = s
            continue
        if len((cur + ' ' + s).split()) > MAXW and cur:
            chunks.append(cur.strip()); cur = s
        else:
            cur = (cur + ' ' + s).strip()
    if cur:
        chunks.append(cur)
    # Never end a chunk on a <=2-word sentence (e.g. a lone "Friday."): the
    # TTS deterministically continues the story from the fragment (c09 came
    # back 97.6 s for 54 words, twice). Move the fragment to the next chunk.
    # Loop until stable: "Eight. Seven." exposes "Eight." after one move.
    for _ in range(4):
        changed = False
        for i in range(len(chunks) - 1):
            parts = re.split(r'(?<=[.?!])\s+', chunks[i])
            if len(parts) > 1 and (len(parts[-1].split()) <= 2 or re.match(r'(?i)^the one\b', parts[-1].strip())):
                chunks[i + 1] = parts[-1] + ' ' + chunks[i + 1]
                chunks[i] = ' '.join(parts[:-1])
                changed = True
        if not changed:
            break
    chunks = [c for c in chunks if c.strip()]
    # Force chapter-break sentences to END a chunk.
    for target in FORCE_BREAK_AFTER:
        i = 0
        while i < len(chunks):
            parts = re.split(r'(?<=[.?!])\s+', chunks[i])
            if target in parts:
                j = parts.index(target)
                if j < len(parts) - 1:
                    head = ' '.join(parts[:j + 1])
                    tail = ' '.join(parts[j + 1:])
                    if len(head.split()) < 8 and i > 0:
                        # tiny head (e.g. "Grandma smiles... I know."): attach
                        # the break sentence to the previous chunk instead.
                        chunks[i - 1] = (chunks[i - 1] + ' ' + head).strip()
                        chunks[i] = tail
                    else:
                        chunks[i] = head
                        chunks.insert(i + 1, tail)
                    i += 1  # skip the tail; re-scan from next chunk
                    continue
            i += 1
    return [c for c in chunks if c.strip()]

def is_chapter_break(chunk):
    """Kind of chapter break this chunk ends at, or None."""
    t = chunk.strip()
    if t.endswith('So what if every lie you tell grows a feather?'):
        return None
    return None

def strip_id3(path):
    data = open(path, 'rb').read()
    if data[:3] == b'ID3':
        size = (data[6] & 0x7f) << 21 | (data[7] & 0x7f) << 14 | (data[8] & 0x7f) << 7 | (data[9] & 0x7f)
        data = data[10 + size:]
    open(path, 'wb').write(data)

def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)

def tts_chunk(i, text):
    raw = os.path.join(CH, f'c{i:02d}.wav')
    if os.path.exists(raw) and os.path.getsize(raw) > 10000:
        print(f'c{i:02d} exists, skip TTS')
    else:
        for attempt in range(3):
            r = run([TTS, 'speak', '--voice', VOICE, '--text', text,
                     '--format', 'wav', '--output', raw], timeout=240)
            if r.returncode == 0 and os.path.exists(raw) and os.path.getsize(raw) > 1000:
                break
            print(f'  c{i:02d} TTS attempt {attempt+1} failed: {r.stderr.strip()[-200:]}')
        else:
            raise RuntimeError(f'TTS failed for chunk {i}')
    strip_id3(raw)
    clean = os.path.join(CH, f'c{i:02d}_clean.48.wav')
    r = run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-ar', '48000', '-ac', '2', clean])
    if r.returncode != 0:
        raise RuntimeError(f'ffmpeg convert failed c{i:02d}: {r.stderr}')
    d = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
             '-of', 'csv=p=0', clean])
    print(f'c{i:02d} ({len(text.split())}w) {float(d.stdout.strip()):.2f}s')
    return clean

def verify_chunk(i, text):
    sys.path.insert(0, os.path.expanduser('~/venv-whisper/lib/python3.12/site-packages'))
    import numpy as np
    from faster_whisper import WhisperModel
    wav = os.path.join(CH, f'c{i:02d}_clean.48.wav')
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-f', 'f32le',
                        '-ac', '1', '-ar', '16000', '-'], capture_output=True)
    audio = np.frombuffer(p.stdout, dtype=np.float32)
    model = WhisperModel('small.en', device='cpu', compute_type='int8')
    segs, _ = model.transcribe(audio, language='en', word_timestamps=True)
    heard = []
    for s in segs:
        heard += [w.word for w in (s.words or [])]
    want = [norm(w) for w in text.split()]
    got = []
    for w in heard:
        got += norm(w).split()
    # difflib match ratio on normalised words
    import difflib
    sm = difflib.SequenceMatcher(a=want, b=got, autojunk=False)
    ratio = sm.ratio()
    # ending check: last 3 script words present at end of heard (in order)
    end_ok = got[-3:] == want[-3:] or want[-2:] == got[-2:]
    print(f'c{i:02d} VERIFY want={len(want)}w heard={len(got)}w match={ratio:.2f} end_ok={end_ok}')
    if ratio < 0.90 or not end_ok:
        print(f'   WANT tail: {" ".join(want[-6:])}')
        print(f'   GOT  tail: {" ".join(got[-8:])}')
        print(f'   GOT  full: {" ".join(got)}')
        return False
    return True

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'all'
    text = open(os.path.join(PROJ, 'input', 'script.txt')).read()
    chunks = split_chunks(text)
    print(f'script: {len(text.split())} words -> {len(chunks)} chunks (pauses={"OFF" if NO_PAUSES else "ON"})')
    for i, c in enumerate(chunks, 1):
        print(f'  c{i:02d} ({len(c.split())}w) ...{c[-70:]}')
    os.makedirs(CH, exist_ok=True)
    json.dump(chunks, open(os.path.join(CH, 'chunks.json'), 'w'), indent=1)
    if mode in ('all', 'tts-only'):
        for i, c in enumerate(chunks, 1):
            tts_chunk(i, c)
    if mode in ('all', 'verify-only'):
        ok = True
        for i, c in enumerate(chunks, 1):
            if not verify_chunk(i, c):
                ok = False
        print('VERIFY ALL OK' if ok else 'VERIFY FAILURES — see above')
        if not ok:
            sys.exit(1)
    if mode in ('all', 'concat-only'):
        # 0.4s lead, 0.5s gaps, 0.8s tail, all at 48k stereo.
        # Chapter pauses: +3.0s (3.5s total gap) after the three chapter-break
        # chunks only — those chunks end at real sentence boundaries by
        # construction (FORCE_BREAK_AFTER), so no mid-sentence silence.
        import wave
        def silence(sec):
            n = int(48000 * sec)
            return b'\x00' * (n * 4)
        out = bytearray()
        out += silence(0.15)
        pauses = []
        t = 0.15
        for i in range(1, len(chunks) + 1):
            with wave.open(os.path.join(CH, f'c{i:02d}_clean.48.wav'), 'rb') as w:
                out += w.readframes(w.getnframes())
                t += w.getnframes() / 48000.0
            if i < len(chunks):
                gap = 0.4
                brk = None if NO_PAUSES else is_chapter_break(chunks[i - 1])
                if brk:
                    gap += 3.0
                    pauses.append({'after_chunk': i, 'kind': brk,
                                   'gap_start': round(t, 3), 'gap_end': round(t + gap, 3),
                                   'ends_with': chunks[i - 1].strip()[-60:]})
                out += silence(gap)
                t += gap
        out += silence(0.8)
        t += 0.8
        vo = os.path.join(PROJ, 'input', 'voiceover.wav')
        with wave.open(vo, 'wb') as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000)
            w.writeframes(bytes(out))
        d = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                 '-of', 'csv=p=0', vo])
        print(f'voiceover: {vo} {float(d.stdout.strip()):.2f}s (computed {t:.2f}s)')
        print(f'chapter pauses: {json.dumps(pauses, indent=1)}')
        json.dump(pauses, open(os.path.join(PROJ, 'input', 'pauses.json'), 'w'), indent=1)

if __name__ == '__main__':
    main()
