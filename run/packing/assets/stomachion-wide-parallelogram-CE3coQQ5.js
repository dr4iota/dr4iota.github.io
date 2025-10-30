const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-wide-parallelogram
title: The parallelogram
game: stomachion-wide
task: Fill the room. The pieces can be turned over.
about: >-
  These pieces are cut from one of the two squares.
order: 13
click: 90
room:
  polygon: [[0, 0], [12, 0], [24, 12], [12, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.012
pieces:
  spear: { polygon: [[0, 0], [12, 0], [2, 4]], flip: true }
  blade: { polygon: [[0, 0], [4, 10], [-4, 2]], flip: true }
  sail: { polygon: [[0, 0], [-4, -8], [0, -12]], flip: true }
  fin: { polygon: [[0, 0], [2, 4], [-4, 4]], flip: true }
  wedge: { polygon: [[0, 0], [-6, 0], [-4, -4]], flip: true }
  splinter: { polygon: [[0, 0], [-6, 0], [-4, -2]], flip: true }
  shield: { polygon: [[0, 0], [0, -6], [6, -6], [8, -2], [6, 0]], flip: true }
goals: [{ in: room }]
solution:
  - spear: [12, 0, 90]
  - blade: [8, 2]
  - sail: [12, 0, 270]
  - fin: [16, 4, 90]
  - wedge: [24, 12]
  - splinter: [18, 12, 90]
  - shield: [18, 12, 270]
`;export{e as default};
