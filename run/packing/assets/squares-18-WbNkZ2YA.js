const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-18
title: Eighteen squares
game: squares
task: Fit the eighteen squares into the large one. Some lie at an odd angle.
about: >-
  Pertti Hämäläinen found this square in 1980, and Mira Cult proved in 2026 that no smaller one
  holds eighteen.
order: 50
# From https://kingbird.myphotos.cc/packing/square-18.svg
room: { rect: [4.82287566, 4.82287566] }
loading: everywhere
margin: 0.0024114
pieces:
  square: { rect: [1, 1], count: 18, color: green }
goals: [{ in: room }]
click: 0
solution:
  - square 1: [0, 0]
  - square 2: [2.82287566, 0]
  - square 3: [3.82287566, 0]
  - square 4: [3.82287566, 1]
  - square 5: [0, 1.82287566]
  - square 6: [3.82287566, 2]
  - square 7: [0, 2.82287566]
  - square 8: [0, 3.82287566]
  - square 9: [1, 3.82287566]
  - square 10: [3.82287566, 3.82287566]
  - square 11: [2.4049838, 0.07426489, 65.70481105]
  - square 12: [1.60285946, 0.72785946, 65.70481105]
  - square 13: [2.81642163, 0.98570272, 65.70481105]
  - square 14: [2.01429728, 1.63929728, 65.70481105]
  - square 15: [3.30857837, 1.86070272, 65.70481105]
  - square 16: [2.50645403, 2.51429728, 65.70481105]
  - square 17: [3.7200162, 2.77214054, 65.70481105]
  - square 18: [2.91789185, 3.42573511, 65.70481105]
`;export{e as default};
