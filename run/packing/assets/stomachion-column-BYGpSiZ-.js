const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-column
title: The column
game: stomachion
task: Fill the room. The pieces can be turned over.
about: >-
  Caesius Bassus names a column among the figures that are made with the pieces.
order: 13
click: 90
room:
  polygon: [[0, 0], [6, 0], [6, 24], [0, 24]]
loading: everywhere
grid: true
# A thousandth of the room's height between two pieces.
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
  - spear: [6, 0, 90]
  - blade: [4, 2]
  - sail 1: [6, 0, 270]
  - sail 2: [0, 24, 90]
  - fin 1: [2, 4, 90]
  - fin 2: [4, 20, 270]
  - wedge: [6, 12]
  - splinter: [3, 12, 90]
  - shield: [3, 12, 270]
  - tooth: [4, 20, 90]
  - kite: [6, 18]
  - ramp: [3, 18, 270]
  - chip: [3, 18, 90]
  - roof: [3, 18]
`;export{n as default};
