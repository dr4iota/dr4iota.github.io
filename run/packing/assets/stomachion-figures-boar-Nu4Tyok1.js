const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-boar
title: The boar
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is loosely
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 17
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[6, 0], [6, 4], [8, 3], [10, 5], [12, 4], [18, 4], [18, 0], [20, 2], [18, 6],
    [18, 10], [12, 13], [9, 13], [6, 15], [6, 13], [0, 10], [2, 7], [6, 7], [6, 6],
    [2, 2]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.01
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
  - spear: [6, 10, 180, over]
  - blade: [8, 8, 270, over]
  - sail 1: [6, 6]
  - sail 2: [6, 10, 0, over]
  - fin 1: [20, 2, 90, over]
  - fin 2: [14, 12, 180]
  - wedge: [18, 10, 270, over]
  - splinter: [18, 7, 180, over]
  - shield: [18, 4, 180]
  - tooth: [8, 3]
  - kite: [12, 10, 270]
  - ramp: [6, 10, 180]
  - chip: [9, 13, 90, over]
  - roof: [0, 10, 90]
`;export{n as default};
