const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-wide-hexagon-3
title: Hexagon 3
game: stomachion-wide
task: Fill the room. The pieces can be turned over.
about: >-
  Archimedes' text is known in Arabic, where the board is a square, and in part in Greek, where
  the figures agree better with a board of two squares side by side. These pieces are cut from
  such a board.
order: 19
click: 90
room:
  polygon: [[4, 0], [16, 0], [22, 6], [22, 18], [18, 22], [0, 4]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.011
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
  - spear: [4, 0]
  - blade: [6, 4, 270]
  - sail 1: [18, 10, 180]
  - sail 2: [22, 18]
  - fin 1: [4, 0]
  - fin 2: [16, 0]
  - wedge: [6, 10, 180]
  - splinter: [12, 10, 270]
  - shield: [12, 10]
  - tooth: [20, 8, 180]
  - kite: [6, 4, 270]
  - ramp: [6, 10, 90]
  - chip: [12, 16, 180]
  - roof: [12, 16, 90]
`;export{n as default};
