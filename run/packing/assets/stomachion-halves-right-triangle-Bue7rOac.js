const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-halves-right-triangle
title: Triangle 1
game: stomachion-halves
task: Fill the room. The pieces can be turned over.
about: >-
  These are the seven pieces of the right half of the Stomachion.
order: 15
click: 90
room:
  polygon: [[0, 0], [12, 0], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.006
pieces:
  sail: { polygon: [[0, 0], [-4, -4], [0, -6]], flip: true }
  fin: { polygon: [[0, 0], [2, 2], [-4, 2]], flip: true }
  tooth: { polygon: [[0, 0], [4, 4], [-2, 1]], flip: true }
  kite: { polygon: [[0, 0], [-2, 2], [-3, 0], [0, -6]], flip: true }
  ramp: { polygon: [[0, 0], [-6, -3], [0, -3]], flip: true }
  chip: { polygon: [[0, 0], [0, 3], [-2, 3]], flip: true }
  roof: { polygon: [[0, 0], [-3, -2], [-3, -6], [3, -6]], flip: true }
goals: [{ in: room }]
solution:
  - sail: [12, 0, 270]
  - fin: [8, 4, 90]
  - tooth: [4, 8, 90]
  - kite: [6, 6]
  - ramp: [3, 6, 270]
  - chip: [3, 6, 90]
  - roof: [3, 6]
`;export{n as default};
