const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-sword
title: The sword
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Marius Victorinus names this figure among those that are made with the pieces. Its outline is
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 10
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[0, 6], [6, 6], [6, 9], [9, 3], [9, 6], [21, 6], [27, 9], [21, 12], [9, 12],
    [9, 15], [6, 9], [6, 12], [0, 12]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.0135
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
  - spear: [21, 12, 180]
  - blade: [19, 10, 90]
  - sail 1: [21, 6, 180]
  - sail 2: [21, 12]
  - fin 1: [7, 11, 270]
  - fin 2: [17, 8, 180]
  - wedge: [9, 12, 90]
  - splinter: [9, 9, 180]
  - shield: [9, 9]
  - tooth: [25, 10, 180]
  - kite: [9, 9]
  - ramp: [0, 9, 180]
  - chip: [0, 9, 180]
  - roof: [0, 9, 90]
`;export{n as default};
