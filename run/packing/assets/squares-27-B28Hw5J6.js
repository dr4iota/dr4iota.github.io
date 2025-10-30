const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-27
title: Twenty-seven squares
game: squares
task: Fit the twenty-seven squares into the large one. The slanted ones lie at 45 degrees.
about: >-
  Frits Göbel found this square in 1979, and wlo2 proved in 2026 that no smaller one holds
  twenty-seven.
order: 65
# From https://kingbird.myphotos.cc/packing/square-27.svg
room: { rect: [5.70710678, 5.70710678] }
loading: everywhere
margin: 0.0028536
pieces:
  square: { rect: [1, 1], count: 27, color: orange }
goals: [{ in: room }]
solution:
  - square 1: [0, 0]
  - square 2: [1, 0]
  - square 3: [2, 0]
  - square 4: [3, 0]
  - square 5: [4.70710678, 0]
  - square 6: [0, 1]
  - square 7: [1, 1]
  - square 8: [2, 1]
  - square 9: [4.70710678, 1.70710678]
  - square 10: [0, 2]
  - square 11: [1, 2]
  - square 12: [3.70710678, 2.70710678]
  - square 13: [4.70710678, 2.70710678]
  - square 14: [0, 3]
  - square 15: [2.70710678, 3.70710678]
  - square 16: [3.70710678, 3.70710678]
  - square 17: [4.70710678, 3.70710678]
  - square 18: [0, 4.70710678]
  - square 19: [1.70710678, 4.70710678]
  - square 20: [2.70710678, 4.70710678]
  - square 21: [3.70710678, 4.70710678]
  - square 22: [4.70710678, 4.70710678]
  - square 23: [4.26776695, 0.73223305, 45]
  - square 24: [3.56066017, 1.43933983, 45]
  - square 25: [2.85355339, 2.14644661, 45]
  - square 26: [2.14644661, 2.85355339, 45]
  - square 27: [1.43933983, 3.56066017, 45]
`;export{e as default};
