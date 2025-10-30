const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-halves-right-hexagon
title: The hexagon
game: stomachion-halves
task: Fill the room. The pieces can be turned over.
about: >-
  These are the seven pieces of the right half of the Stomachion.
order: 14
click: 90
room:
  polygon: [[0, 0], [6, 0], [12, 6], [12, 9], [6, 9], [0, 3]]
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
  - sail: [6, 0, 180]
  - fin: [10, 4]
  - tooth: [4, 7, 180]
  - kite: [6, 9, 90]
  - ramp: [12, 9]
  - chip: [0, 3, 180]
  - roof: [0, 3, 90]
`;export{n as default};
