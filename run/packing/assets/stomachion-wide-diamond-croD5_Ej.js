const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-wide-diamond
title: Square on a corner
game: stomachion-wide
task: Fill the room. The pieces can be turned over.
about: >-
  Archimedes' text is known in Arabic, where the board is a square, and in part in Greek, where
  the figures agree better with a board of two squares side by side. These pieces are cut from
  such a board.
order: 15
click: 90
room:
  polygon: [[12, 0], [24, 12], [12, 24], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.012
pieces:
  spear: { polygon: [[0, 0], [12, 0], [2, 4]], flip: true }
  blade: { polygon: [[0, 0], [4, 10], [-4, 2]], flip: true }
  sail: { polygon: [[0, 0], [-4, -8], [0, -12]], count: 2, flip: true }
  fin: { polygon: [[0, 0], [2, 4], [-4, 4]], count: 2, flip: true }
  wedge: { polygon: [[0, 0], [-6, 0], [-4, -4]], flip: true }
  splinter: { polygon: [[0, 0], [-6, 0], [-4, -2]], flip: true }
  shield: { polygon: [[0, 0], [0, -6], [6, -6], [8, -2], [6, 0]], flip: true }
  tooth: { polygon: [[0, 0], [4, 8], [-2, 2]], flip: true }
  kite: { polygon: [[0, 0], [-4, 2], [-6, 0], [0, -6]], flip: true }
  ramp: { polygon: [[0, 0], [-6, -6], [0, -6]], flip: true }
  chip: { polygon: [[0, 0], [0, 6], [-2, 6]], flip: true }
  roof: { polygon: [[0, 0], [-6, -2], [-6, -6], [6, -6]], flip: true }
goals: [{ in: room }]
solution:
  - spear: [12, 12]
  - blade: [14, 16, 270]
  - sail 1: [12, 12, 180]
  - sail 2: [12, 12, 90]
  - fin 1: [8, 20, 270]
  - fin 2: [2, 14, 270]
  - wedge: [18, 6]
  - splinter: [12, 6, 90]
  - shield: [6, 12, 90]
  - tooth: [20, 8, 90]
  - kite: [6, 12]
  - ramp: [6, 6, 90]
  - chip: [12, 12, 90]
  - roof: [12, 12]
`;export{n as default};
