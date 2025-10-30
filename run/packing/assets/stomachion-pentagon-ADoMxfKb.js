const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-pentagon
title: The pentagon
game: stomachion
task: Fill the room. The pieces can be turned over.
order: 15
click: 90
room:
  polygon: [[0, 0], [9, 0], [15, 6], [9, 12], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.0075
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
  - spear: [15, 6, 180]
  - blade: [13, 4, 90]
  - sail 1: [15, 6, 270]
  - sail 2: [3, 0, 180]
  - fin 1: [11, 10, 90]
  - fin 2: [2, 4, 90]
  - wedge: [0, 0, 180]
  - splinter: [3, 0, 270]
  - shield: [3, 12, 270]
  - tooth: [7, 4, 180]
  - kite: [9, 0, 270]
  - ramp: [6, 12, 90]
  - chip: [6, 12, 90]
  - roof: [6, 12]
`;export{n as default};
