const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-28
title: Twenty-eight squares
game: squares
task: Fit the twenty-eight squares into the large one. They lie at several odd angles.
about: >-
  David Ellsworth found this square with a computer in 2025, and FFMeat published a proof in
  2026 that no smaller one holds twenty-eight.
order: 70
# From https://kingbird.myphotos.cc/packing/square-28.svg
room: { rect: [5.82444462, 5.82444462] }
loading: everywhere
margin: 0.0029122
pieces:
  square: { rect: [1, 1], count: 28, color: yellow }
goals: [{ in: room }]
click: 0
solution:
  - square 1: [0, 0]
  - square 2: [1, 0]
  - square 3: [2, 0]
  - square 4: [3.82444462, 0]
  - square 5: [4.82444462, 0]
  - square 6: [0, 1]
  - square 7: [4.82444462, 1]
  - square 8: [4.82444462, 2]
  - square 9: [0, 2.82444462]
  - square 10: [0, 3.82444462]
  - square 11: [4.82444462, 3.82444462]
  - square 12: [0, 4.82444462]
  - square 13: [1, 4.82444462]
  - square 14: [2.82444462, 4.82444462]
  - square 15: [3.82444462, 4.82444462]
  - square 16: [4.82444462, 4.82444462]
  - square 17: [3.20975313, 0.64092694, 30.29140782]
  - square 18: [1.84188378, 1, 30.29140782]
  - square 19: [3.96097342, 1.33748564, 30.29140782]
  - square 20: [2.70535498, 1.50439814, 30.29140782]
  - square 21: [1.14532508, 1.75122029, 30.29140782]
  - square 22: [3.45657527, 2.20095684, 30.29140782]
  - square 23: [2.00879628, 2.25561843, 30.29140782]
  - square 24: [4.32004647, 2.70535498, 30.29140782]
  - square 25: [2.76001657, 2.95217713, 30.29140782]
  - square 26: [1.50439814, 3.11908963, 30.29140782]
  - square 27: [3.62348777, 3.45657527, 30.29140782]
  - square 28: [2.25561843, 3.81564833, 30.29140782]
`;export{e as default};
