const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-goose
title: The flying goose
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is adapted
  from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license, CC BY-SA
  4.0.
order: 14
click: 0
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[30, 6], [24, 6], [20, 8], [20, 14], [21, 16], [20, 20], [14, 8], [14, 5], [2, 5],
    [1.105573, 0.975078], [4.683282, 3.658359], [8, 2], [26, 2]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.014447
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
  - wedge: [4.683282, 3.658359, -26.565051]
  - spear: [20, 8, 90]
  - blade: [18, 10]
  - sail 1: [20, 8, 270]
  - sail 2: [20, 2, 180]
  - fin 1: [6, 3]
  - fin 2: [28, 4]
  - splinter: [20, 20, 90]
  - shield: [14, 2, 180]
  - tooth: [24, 6, 180]
  - kite: [26, 2, 270]
  - ramp: [17, 8, 90]
  - chip: [17, 8, 90]
  - roof: [17, 8]
`;export{n as default};
