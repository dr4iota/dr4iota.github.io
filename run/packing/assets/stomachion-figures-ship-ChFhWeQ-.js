const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-ship
title: The ship
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Caesius Bassus and Marius Victorinus name this figure among those that are made with the
  pieces. Its outline is loosely adapted from a drawing by Meisenstrasse on Wikimedia Commons,
  and is under the same license, CC BY-SA 4.0.
order: 20
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[4, 0], [4, 1], [10, 1], [16, 4], [16, 10], [14, 8], [16, 4], [14, 7], [13, 7],
    [9, 11], [11, 11], [9, 14], [10, 13], [10, 16], [18, 12], [22, 16], [10, 16],
    [10, 19], [8, 15], [6, 16], [0, 16], [0, 13], [6, 13], [8, 15], [9, 14], [9, 11],
    [7, 7], [4, 7], [4, 6], [2, 8], [1, 6]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.011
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
  - spear: [22, 16, 180]
  - blade: [20, 14, 90]
  - sail 1: [13, 7, 270]
  - sail 2: [4, 7, 90]
  - fin 1: [14, 8, 270, over]
  - fin 2: [8, 15, 270]
  - wedge: [7, 1, 180]
  - splinter: [10, 1, 270]
  - shield: [0, 16]
  - tooth: [8, 3, 90]
  - kite: [4, 6]
  - ramp: [7, 1, 270]
  - chip: [9, 14, 180]
  - roof: [16, 4, 270]
`;export{n as default};
