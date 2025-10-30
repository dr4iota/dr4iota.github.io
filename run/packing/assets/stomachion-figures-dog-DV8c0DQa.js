const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-dog
title: The barking dog
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is loosely
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 19
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[7, 0], [9, 10], [10, 9], [10, 3], [12, 7], [11, 8], [12, 10], [13, 6], [13, 3],
    [15, 6], [16, 6], [13, 12], [21, 4], [18, 10], [19, 12], [20, 13], [24, 12],
    [24, 15], [20, 13], [21, 14], [11, 16], [7, 18], [5, 17], [3, 21], [0, 19],
    [0, 15], [6, 15], [5, 17], [7, 15]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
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
  - spear: [7, 12, 270]
  - blade: [21, 14, 90]
  - sail 1: [13, 12, 90]
  - sail 2: [7, 12, 90]
  - fin 1: [12, 7, 90]
  - fin 2: [15, 14, 180]
  - wedge: [24, 15, 270, over]
  - splinter: [13, 6, 270]
  - shield: [7, 15]
  - tooth: [17, 8, 270]
  - kite: [7, 15, 90, over]
  - ramp: [16, 6, 270]
  - chip: [13, 3, 0, over]
  - roof: [3, 21]
`;export{n as default};
