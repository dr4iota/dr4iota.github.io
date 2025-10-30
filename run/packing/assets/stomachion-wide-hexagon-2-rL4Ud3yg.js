const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-wide-hexagon-2
title: Hexagon 2
game: stomachion-wide
task: Fill the room. The pieces can be turned over.
about: >-
  Archimedes' text is known in Arabic, where the board is a square, and in part in Greek, where
  the figures agree better with a board of two squares side by side. These pieces are cut from
  such a board.
order: 18
click: 90
room:
  polygon: [[0, 0], [12, 0], [18, 6], [18, 18], [6, 18], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.009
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
  - spear: [0, 12, 270]
  - blade: [4, 10, 180]
  - sail 1: [14, 14, 270]
  - sail 2: [6, 18, 90]
  - fin 1: [6, 10]
  - fin 2: [14, 14, 270]
  - wedge: [0, 0, 180]
  - splinter: [6, 0, 270]
  - shield: [12, 6, 90]
  - tooth: [0, 12, 270]
  - kite: [8, 14, 90]
  - ramp: [12, 0, 180]
  - chip: [6, 6, 180]
  - roof: [6, 6, 90]
`;export{n as default};
