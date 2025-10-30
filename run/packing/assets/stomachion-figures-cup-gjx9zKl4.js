const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-cup
title: The cup
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is adapted
  from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license, CC BY-SA
  4.0.
order: 12
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[6, 0], [18, 0], [12, 3], [18, 3], [18, 9], [21, 9], [24, 15], [18, 15], [18, 9],
    [6, 9], [6, 15], [0, 15], [3, 9], [6, 9], [6, 3], [12, 3]]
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
  - spear: [18, 9, 180]
  - blade: [16, 7, 90]
  - sail 1: [18, 15, 90]
  - sail 2: [18, 9]
  - fin 1: [14, 2, 180]
  - fin 2: [14, 5, 180]
  - wedge: [6, 9, 90]
  - splinter: [6, 6, 180]
  - shield: [6, 6]
  - tooth: [22, 11, 90]
  - kite: [12, 0, 270]
  - ramp: [21, 9, 270]
  - chip: [3, 9, 270]
  - roof: [3, 9, 180]
`;export{n as default};
