const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-gladiator
title: The gladiator
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is loosely
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 22
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[20, 0], [22, 10], [20, 12], [20, 16], [17, 18], [21, 18], [19, 19], [25, 22],
    [28, 20], [28, 22], [31, 22], [30, 23], [33, 29], [29, 25], [30, 23], [29, 24],
    [25, 22], [17, 22], [21, 26], [17, 28], [17, 22], [13, 22], [12, 18], [10, 18],
    [10, 12], [13, 18], [17, 18], [14, 12], [6, 8], [0, 8], [4, 7], [14, 9], [20, 9]]
loading: everywhere
grid: true
# A thousandth of the room's width between two pieces.
margin: 0.0165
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
  - spear: [20, 12, 270]
  - blade: [14, 9, 90, over]
  - sail 1: [19, 22, 270, over]
  - sail 2: [17, 22, 180]
  - fin 1: [29, 24, 180, over]
  - fin 2: [17, 20, 180]
  - wedge: [15, 18, 180, over]
  - splinter: [0, 8, 0, over]
  - shield: [20, 12, 0, over]
  - tooth: [29, 25, 270, over]
  - kite: [19, 22, 90]
  - ramp: [13, 18, 270, over]
  - chip: [25, 22, 270, over]
  - roof: [17, 18, 0, over]
`;export{n as default};
