const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-small-tree
title: The small tree
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Marius Victorinus names this figure among those that are made with the pieces. Its outline is
  adapted from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license,
  CC BY-SA 4.0.
order: 13
click: 0
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[3, 0], [6, 0], [6, 12], [6.633437, 13.266874], [12, 17.291796], [12, 24],
    [3, 24], [0, 18], [3, 12]]
loading: everywhere
# A thousandth of the room's height between two pieces.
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
  - wedge: [3, 0, -180]
  - fin 1: [5, 4, 90]
  - splinter: [6, 0, -90]
  - shield: [6, 12, -90]
  - ramp: [3, 12, 90, over]
  - tooth: [4, 14, 90]
  - blade: [8, 22, 180]
  - spear: [6, 24, -90]
  - fin 2: [10.211146, 15.950155, 63.434949]
  - sail 1: [0, 18, 90]
  - kite: [9.316718, 18.633437, 153.434949]
  - roof: [3, 24, 0, over]
  - sail 2: [6, 24, 90]
  - chip: [3, 24, -90, over]
`;export{n as default};
