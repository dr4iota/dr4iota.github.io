const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-wide-square-2
title: Square 2
game: stomachion-wide
task: Fill the room. The pieces can be turned over.
about: >-
  These pieces are cut from one of the two squares.
order: 11
click: 90
room:
  polygon: [[0, 0], [12, 0], [12, 12], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.006
pieces:
  sail: { polygon: [[0, 0], [-4, -8], [0, -12]], flip: true }
  fin: { polygon: [[0, 0], [2, 4], [-4, 4]], flip: true }
  tooth: { polygon: [[0, 0], [4, 8], [-2, 2]], flip: true }
  kite: { polygon: [[0, 0], [-4, 2], [-6, 0], [0, -6]], flip: true }
  ramp: { polygon: [[0, 0], [-6, -6], [0, -6]], flip: true }
  chip: { polygon: [[0, 0], [0, 6], [-2, 6]], flip: true }
  roof: { polygon: [[0, 0], [-6, -2], [-6, -6], [6, -6]], flip: true }
goals: [{ in: room }]
solution:
  - sail: [12, 12]
  - fin: [4, 8]
  - tooth: [8, 4]
  - kite: [6, 12, 90]
  - ramp: [6, 6, 270]
  - chip: [6, 6, 90]
  - roof: [6, 6]
`;export{n as default};
