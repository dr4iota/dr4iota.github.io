const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-helmet
title: The helmet
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Caesius Bassus names this figure among those that are made with the pieces. Its outline is
  loosely adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same
  license, CC BY-SA 4.0.
order: 16
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[11, 0], [15, 8], [11, 12], [17, 12], [17, 15], [15, 18], [10, 18], [10, 21],
    [8, 21], [10, 18], [8, 18], [8, 19], [2, 16], [3, 14], [0, 8], [4, 12], [8, 10],
    [8, 6]]
loading: everywhere
grid: true
# A thousandth of the room's height between two pieces.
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
  - spear: [11, 12, 270]
  - blade: [13, 10, 180]
  - sail 1: [8, 16, 270, over]
  - sail 2: [8, 16]
  - fin 1: [10, 10, 90]
  - fin 2: [9, 4, 270, over]
  - wedge: [17, 15, 270, over]
  - splinter: [17, 12, 180, over]
  - shield: [11, 18, 270]
  - tooth: [4, 12, 90, over]
  - kite: [11, 6, 180, over]
  - ramp: [8, 19]
  - chip: [10, 18]
  - roof: [17, 15, 270]
`;export{e as default};
