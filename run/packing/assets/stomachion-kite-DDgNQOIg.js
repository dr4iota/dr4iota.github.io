const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-kite
title: The kite
game: stomachion
task: Fill the room. The pieces can be turned over.
order: 20
click: 90
room:
  polygon: [[2, 0], [18, 8], [8, 18], [0, 2]]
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
  - spear: [2, 6, 180, over]
  - blade: [4, 4, 270, over]
  - sail 1: [2, 6, 0, over]
  - sail 2: [14, 12, 0, over]
  - fin 1: [0, 2, 270]
  - fin 2: [6, 14, 270]
  - wedge: [2, 6, 180]
  - splinter: [5, 6, 270]
  - shield: [5, 6, 90]
  - tooth: [12, 14, 90]
  - kite: [14, 12]
  - ramp: [11, 12, 270]
  - chip: [11, 12, 90]
  - roof: [11, 12]
`;export{n as default};
