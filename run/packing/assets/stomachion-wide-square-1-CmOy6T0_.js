const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-wide-square-1
title: Square 1
game: stomachion-wide
task: Fill the room. The pieces can be turned over.
about: >-
  These pieces are cut from one of the two squares.
order: 10
click: 90
room:
  polygon: [[0, 0], [12, 0], [12, 12], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.006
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
  - spear: [0, 12, 270]
  - blade: [4, 10, 180]
  - sail: [0, 12, 90]
  - fin: [8, 8, 270]
  - wedge: [0, 0, 180]
  - splinter: [6, 0, 270]
  - shield: [6, 0, 90]
`;export{e as default};
