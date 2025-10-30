const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-hunter
title: The crouching hunter
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is loosely
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 21
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[17, 0], [23, 0], [25, 1], [23, 3], [17, 3], [21, 7], [17, 9], [17, 7], [16, 7],
    [14, 8], [16, 9], [14, 11], [8, 11], [5, 8], [3, 12], [0, 12], [3, 6], [4, 7],
    [5, 7], [7, 5], [1, 5], [1, 2], [3, 3], [9, 3], [10, 5], [14, 1], [17, 1]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.0125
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
  - spear: [4, 7]
  - blade: [6, 9, 270]
  - sail 1: [17, 3, 180]
  - sail 2: [5, 7, 90]
  - fin 1: [5, 8, 90, over]
  - fin 2: [7, 5, 180, over]
  - wedge: [1, 2, 90, over]
  - splinter: [1, 5, 0, over]
  - shield: [17, 0, 180, over]
  - tooth: [10, 5, 270]
  - kite: [14, 11, 270, over]
  - ramp: [0, 12, 90]
  - chip: [14, 1, 270]
  - roof: [14, 1, 180]
`;export{n as default};
