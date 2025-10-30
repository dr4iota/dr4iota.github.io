const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-hexagon
title: The hexagon
game: stomachion
task: Fill the room. The pieces can be turned over.
order: 22
click: 90
room:
  polygon: [[6, 0], [12, 0], [18, 6], [12, 12], [6, 12], [0, 6]]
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
  - spear: [0, 6]
  - blade: [2, 8, 270]
  - sail 1: [18, 6, 270]
  - sail 2: [0, 6, 90]
  - fin 1: [4, 2, 270]
  - fin 2: [14, 10, 90]
  - wedge: [12, 6, 270]
  - splinter: [12, 9]
  - shield: [12, 9, 180]
  - tooth: [14, 2]
  - kite: [12, 0, 270]
  - ramp: [12, 3, 180]
  - chip: [12, 3]
  - roof: [12, 3, 270]
`;export{n as default};
