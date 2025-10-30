const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-19
title: Nineteen squares
game: squares
task: Fit the nineteen squares into the large one.
about: >-
  Robert Wainwright found this square in 1979, and Oscar Fitzharding proved in 2026 that no
  smaller one holds nineteen.
order: 60
# From https://kingbird.myphotos.cc/packing/square-19.svg
room: { rect: [4.88561808, 4.88561808] }
loading: everywhere
margin: 0.0024428
pieces:
  square: { rect: [1, 1], count: 19, color: purple }
goals: [{ in: room }]
solution:
  - square 1: [0, 0]
  - square 2: [1, 0]
  - square 3: [3.88561808, 0]
  - square 4: [0, 1]
  - square 5: [3.88561808, 1.88561808]
  - square 6: [2.88561808, 2.88561808]
  - square 7: [3.88561808, 2.88561808]
  - square 8: [0, 3.88561808]
  - square 9: [1.88561808, 3.88561808]
  - square 10: [2.88561808, 3.88561808]
  - square 11: [3.88561808, 3.88561808]
  - square 12: [2.91421356, 0.02859548, 45]
  - square 13: [3.62132034, 0.73570226, 45]
  - square 14: [2.23570226, 0.76429774, 45]
  - square 15: [2.94280904, 1.47140452, 45]
  - square 16: [1.47140452, 1.52859548, 45]
  - square 17: [0.73570226, 2.20710678, 45]
  - square 18: [2.1785113, 2.23570226, 45]
  - square 19: [1.44280904, 2.91421356, 45]
`;export{e as default};
