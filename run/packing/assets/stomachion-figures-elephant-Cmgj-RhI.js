const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-elephant
title: The elephant
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is loosely
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 18
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[4, 0], [6, 2], [4, 6], [4, 8], [9, 8], [8, 6], [11, 0], [11, 6], [9, 8], [13, 8],
    [15, 10], [19, 8], [19, 4], [21, 6], [19, 10], [19, 11], [15, 15], [11, 13],
    [3, 15], [1, 14], [0, 12], [0, 6], [4, 2]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.0105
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
  - spear: [19, 11, 0, over]
  - blade: [17, 13, 90, over]
  - sail 1: [4, 2, 180, over]
  - sail 2: [0, 12, 0, over]
  - fin 1: [6, 2, 90, over]
  - fin 2: [21, 6, 90, over]
  - wedge: [7, 11, 90, over]
  - splinter: [7, 14, 180, over]
  - shield: [7, 11]
  - tooth: [0, 12, 270]
  - kite: [11, 6]
  - ramp: [19, 8, 180, over]
  - chip: [4, 8, 270]
  - roof: [4, 8, 180]
`;export{e as default};
