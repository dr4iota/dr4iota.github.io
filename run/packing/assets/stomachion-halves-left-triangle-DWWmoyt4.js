const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-halves-left-triangle
title: Triangle 2
game: stomachion-halves
task: Fill the room. The pieces can be turned over.
about: >-
  These are the seven pieces of the left half of the Stomachion.
order: 19
click: 90
room:
  polygon: [[0, 0], [12, 0], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.006
pieces:
  spear: { polygon: [[0, 0], [12, 0], [2, 2]], flip: true }
  blade: { polygon: [[0, 0], [2, 10], [-2, 2]], flip: true }
  sail: { polygon: [[0, 0], [-4, -4], [0, -6]], flip: true }
  fin: { polygon: [[0, 0], [2, 2], [-4, 2]], flip: true }
  wedge: { polygon: [[0, 0], [-3, 0], [-2, -4]], flip: true }
  splinter: { polygon: [[0, 0], [-6, 0], [-4, -1]], flip: true }
  shield: { polygon: [[0, 0], [0, -3], [6, -3], [8, -1], [6, 0]], flip: true }
goals: [{ in: room }]
solution:
  - spear: [0, 12, 270]
  - blade: [2, 10, 180]
  - sail: [12, 0, 270]
  - fin: [8, 4, 90]
  - wedge: [0, 0, 180]
  - splinter: [3, 0, 270]
  - shield: [3, 0, 90]
`;export{e as default};
