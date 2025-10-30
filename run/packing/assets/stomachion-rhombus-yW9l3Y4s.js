const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-rhombus
title: The rhombus
game: stomachion
task: Fill the room. The pieces can be turned over.
order: 18
click: 90
room:
  polygon: [[12, 0], [24, 6], [12, 12], [0, 6]]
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
  - spear: [12, 6, 180]
  - blade: [10, 4, 90]
  - sail 1: [18, 3, 180]
  - sail 2: [12, 6]
  - fin 1: [10, 7]
  - fin 2: [8, 8, 180]
  - wedge: [12, 12, 90]
  - splinter: [12, 9, 180]
  - shield: [18, 6, 180]
  - tooth: [22, 7, 180]
  - kite: [6, 6, 270]
  - ramp: [12, 12]
  - chip: [18, 3]
  - roof: [18, 3, 270]
`;export{n as default};
