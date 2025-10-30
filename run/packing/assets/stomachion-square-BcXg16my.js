const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-square
title: The square
game: stomachion
task: Fill the room. The pieces can be turned over.
about: >-
  Archimedes is said to have written about this puzzle, more than 2200 years ago. Bill Cutler
  found with a computer in 2003 that there are 536 ways to fill the square, not counting one
  again when the whole square is turned or mirrored.
order: 14
click: 90
room:
  polygon: [[0, 0], [12, 0], [12, 12], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.006
pieces:
  spear: { polygon: [[0, 0], [12, 0], [2, 2]], flip: true }
  blade: { polygon: [[0, 0], [2, 10], [-2, 2]], flip: true }
  sail: { polygon: [[0, 0], [-4, -4], [0, -6]], count: 2, flip: true }
  fin: { polygon: [[0, 0], [2, 2], [-4, 2]], count: 2, flip: true }
  wedge: { polygon: [[0, 0], [-3, 0], [-2, -4]], flip: true }
  splinter: { polygon: [[0, 0], [-6, 0], [-4, -1]], flip: true }
  shield: { polygon: [[0, 0], [0, -3], [6, -3], [8, -1], [6, 0]], flip: true }
  tooth: { polygon: [[0, 0], [4, 4], [-2, 1]], flip: true }
  kite: { polygon: [[0, 0], [-2, 2], [-3, 0], [0, -6]], flip: true }
  ramp: { polygon: [[0, 0], [-6, -3], [0, -3]], flip: true }
  chip: { polygon: [[0, 0], [0, 3], [-2, 3]], flip: true }
  roof: { polygon: [[0, 0], [-3, -2], [-3, -6], [3, -6]], flip: true }
goals: [{ in: room }]
solution:
  - spear: [0, 0]
  - blade: [2, 2, 270]
  - sail 1: [0, 0, 180]
  - sail 2: [12, 12]
  - fin 1: [4, 4]
  - fin 2: [8, 8, 180]
  - wedge: [12, 0, 270]
  - splinter: [12, 3]
  - shield: [12, 3, 180]
  - tooth: [8, 8]
  - kite: [6, 6, 270]
  - ramp: [6, 9, 180]
  - chip: [6, 9]
  - roof: [6, 9, 270]
`;export{n as default};
