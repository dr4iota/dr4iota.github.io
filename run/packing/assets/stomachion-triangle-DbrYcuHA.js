const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-triangle
title: The triangle
game: stomachion
task: Fill the room. The pieces can be turned over.
order: 21
click: 90
room:
  polygon: [[0, 0], [24, 0], [12, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.012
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
  - spear: [12, 12, 270]
  - blade: [14, 10, 180]
  - sail 1: [24, 0, 270]
  - sail 2: [12, 12]
  - fin 1: [20, 4, 90]
  - fin 2: [8, 8, 180]
  - wedge: [12, 0, 180]
  - splinter: [15, 0, 270]
  - shield: [15, 0, 90]
  - tooth: [4, 4, 180]
  - kite: [6, 6, 90]
  - ramp: [6, 3]
  - chip: [6, 3, 180]
  - roof: [6, 3, 90]
`;export{n as default};
