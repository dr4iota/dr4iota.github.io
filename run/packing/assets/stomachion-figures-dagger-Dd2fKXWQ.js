const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-dagger
title: The dagger
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Caesius Bassus names this figure among those that are made with the pieces. Its outline is
  loosely adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same
  license, CC BY-SA 4.0.
order: 15
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[4, 0], [6, 2], [7, 6], [8, 8], [8, 20], [7, 24], [6, 24], [8, 26], [6, 27],
    [6, 30], [0, 30], [0, 24], [4, 24], [0, 20], [4, 12]]
loading: everywhere
grid: true
# A thousandth of the room's height between two pieces.
margin: 0.015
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
  - spear: [4, 24, 90, over]
  - blade: [2, 22, 180, over]
  - sail 1: [8, 8, 180, over]
  - sail 2: [4, 18, 0, over]
  - fin 1: [6, 2, 90, over]
  - fin 2: [6, 16, 270]
  - wedge: [4, 6, 0, over]
  - splinter: [7, 24, 90]
  - shield: [7, 24, 270]
  - tooth: [8, 8, 90]
  - kite: [6, 24, 270]
  - ramp: [7, 6, 270]
  - chip: [6, 27]
  - roof: [6, 27, 270]
`;export{e as default};
