const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-11
title: Eleven squares
game: squares
task: Fit the eleven squares into the large one. Some lie at an odd angle.
about: >-
  Walter Trump found this square in 1979, and Manasseh Ahmed proved in 2026 that no smaller one
  holds eleven.
order: 30
# From https://kingbird.myphotos.cc/packing/square-11.svg
room: { rect: [3.87708359, 3.87708359] }
loading: everywhere
margin: 0.0019385
pieces:
  square: { rect: [1, 1], count: 11, color: red }
goals: [{ in: room }]
click: 0
solution:
  - square 1: [0, 0]
  - square 2: [2.87708359, 0.84452528]
  - square 3: [2.87708359, 1.87708359]
  - square 4: [0, 2.87708359]
  - square 5: [1.87708359, 2.87708359]
  - square 6: [2.87708359, 2.87708359]
  - square 7: [2.28140511, 0, 40.18193729]
  - square 8: [1.38118358, 0.54864159, 40.18193729]
  - square 9: [2.12913359, 1.21286259, 40.18193729]
  - square 10: [0.64521687, 1.23600053, 40.18193729]
  - square 11: [1.39316687, 1.90022152, 40.18193729]
`;export{e as default};
