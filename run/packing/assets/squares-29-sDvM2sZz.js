const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-29
title: Twenty-nine squares
game: squares
task: Fit the twenty-nine squares into the large one. They lie at several odd angles.
about: >-
  Thomas Schadt found this square in December 2025, with a program that starts from a random
  heap. David Ellsworth then worked out its exact size.
order: 80
# From https://kingbird.myphotos.cc/packing/square-29.svg
room: { rect: [5.93383346, 5.93383346] }
loading: everywhere
margin: 0.0029669
pieces:
  square: { rect: [1, 1], count: 29, color: teal }
goals: [{ in: room }]
click: 0
solution:
  - square 1: [0, 0]
  - square 2: [1, 0]
  - square 3: [2.93383346, 0]
  - square 4: [3.93383346, 0]
  - square 5: [4.93383346, 0]
  - square 6: [0, 1]
  - square 7: [4.93383346, 1]
  - square 8: [4.93383346, 2]
  - square 9: [3.93383346, 3.93383346]
  - square 10: [4.93383346, 3.93383346]
  - square 11: [0, 4.93383346]
  - square 12: [1, 4.93383346]
  - square 13: [2.93383346, 4.93383346]
  - square 14: [3.93383346, 4.93383346]
  - square 15: [4.93383346, 4.93383346]
  - square 16: [2.17003003, 0.63962586, 25.25865531]
  - square 17: [3.10529877, 1, 24.96258799]
  - square 18: [1.29353781, 1.3501386, 24.3083584]
  - square 19: [4.02724991, 1.38901421, 24.96258799]
  - square 20: [2.18918264, 1.79654051, 20.80012676]
  - square 21: [0.35510903, 2.09068314, 20.80012676]
  - square 22: [3.12400753, 2.15164955, 20.80012676]
  - square 23: [1.263751, 2.51471873, 20.80012676]
  - square 24: [4.83269095, 2.67933928, 72.49373152]
  - square 25: [2.1985759, 2.86982776, 20.80012676]
  - square 26: [3.13340079, 3.22493679, 20.80012676]
  - square 27: [0.36670916, 3.24368128, 20.80012676]
  - square 28: [1.30153405, 3.59879031, 20.80012676]
  - square 29: [2.23635894, 3.95389934, 20.80012676]
`;export{e as default};
