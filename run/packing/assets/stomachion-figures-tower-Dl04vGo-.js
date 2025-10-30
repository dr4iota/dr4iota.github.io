const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-stomachion-gen.mjs.
id: stomachion-figures-tower
title: The tower
game: stomachion-figures
task: Fill the room. The pieces can be turned over.
about: >-
  Ausonius names this figure among those that are made with the pieces. Its outline is adapted
  from a drawing by Meisenstrasse on Wikimedia Commons, and is under the same license, CC BY-SA
  4.0.
order: 11
click: 90
# From https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg; see the script
room:
  polygon: [[0, 0], [12, 0], [9, 6], [9, 18], [12, 18], [6, 21], [0, 18], [3, 18], [3, 6]]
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
  - spear: [6, 0, 90]
  - blade: [4, 2]
  - sail 1: [6, 0, 270]
  - sail 2: [12, 0, 270]
  - fin 1: [8, 20, 180]
  - fin 2: [8, 4, 90]
  - wedge: [6, 12]
  - splinter: [3, 12, 90]
  - shield: [9, 12, 270]
  - tooth: [8, 4, 270]
  - kite: [6, 18, 270]
  - ramp: [6, 18, 90]
  - chip: [6, 18, 90]
  - roof: [6, 18]
`;export{n as default};
