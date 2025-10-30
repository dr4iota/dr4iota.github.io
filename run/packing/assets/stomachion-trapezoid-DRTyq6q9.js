const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-trapezoid
title: The trapezoid
game: stomachion
task: Fill the room. The pieces can be turned over.
order: 16
click: 90
room:
  polygon: [[0, 0], [18, 0], [12, 12], [6, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.009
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
  - spear: [6, 0, 90]
  - blade: [4, 2]
  - sail 1: [6, 0, 270]
  - sail 2: [6, 12, 90]
  - fin 1: [8, 4, 90]
  - fin 2: [10, 8, 270]
  - wedge: [6, 0, 180]
  - splinter: [9, 0, 270]
  - shield: [9, 0, 90]
  - tooth: [10, 8, 90]
  - kite: [6, 6, 180]
  - ramp: [15, 6, 270]
  - chip: [15, 6, 90]
  - roof: [15, 6]
`;export{n as default};
