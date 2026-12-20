// scenes/cast.js — psychology series cast (LOCKED, separate from What If heroes).
// MILO = presenter hero: black round head, VIOLET hoodie #7C5CBF, GOLD rim light.
// Shots pass rim { color: '#ffd76a', dir: [-1, -1], w: 4 } on Milo only.
// Supporting cast: June (friend at dinner, coral), Dev (coworker, slate suit +
// glasses), Rosa (café passerby, rose + bun). All solid black round heads.
export const CAST = {
  MILO: { name: 'Milo', outfit: { top: 'hoodie', color: '#7C5CBF', legs: '#23202e' } },
  JUNE: { name: 'June', outfit: { top: 'tshirt', color: '#e07856', legs: '#2a2a33', head: 'ponytail', headColor: '#ffd76a' } },
  DEV:  { name: 'Dev',  outfit: { top: 'suit', color: '#3a4a6b', color2: '#c94a3a', legs: '#23202e', face: 'glasses' } },
  ROSA: { name: 'Rosa', outfit: { top: 'tshirt', color: '#d06a8a', legs: '#2a2a33', head: 'bun' } },
};
export const MILO_RIM = { color: '#ffd76a', dir: [-1, -1], w: 4 };
