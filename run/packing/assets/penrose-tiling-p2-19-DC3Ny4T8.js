const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-penrose-p2-gen.mjs.
id: penrose-tiling-p2-19
title: 13 kites, 6 darts
game: penrose-tiling
task: Fill the shape with kites and darts, leaving no gap.
order: 19.5
click: 36
# From the deflation rule of Rich Schwartz, Penrose Tiling Basics (2007), section 2
room:
  polygon: [[-1.538842, -2.118034], [-0.587785, -3.427051], [0, -2.618034],
    [0.587785, -3.427051], [1.538842, -2.118034], [2.489898, -3.427051],
    [4.02874, -1.309017], [4.02874, 1.309017], [2.489898, 0.809017],
    [2.489898, 2.427051], [1.538842, 2.118034], [1.538842, 3.118034], [0, 2.618034],
    [-1.538842, 0.5]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.003273
pieces:
  kite:
    polygon: [[0.951057, -1.309017], [1.538842, -0.5], [1.538842, 0.5], [0, 0]]
    count: 13
  dart:
    polygon: [[-0.951057, -0.309017], [0.587785, -0.809017], [0.587785, 0.809017],
      [0, 0]]
    count: 6
goals: [{ in: room }]
solution:
  - kite 1: [0, 0]
  - dart 1: [0.951057, -1.309017]
  - dart 2: [1.538842, 0.5, 72]
  - kite 2: [0, 0, 72]
  - kite 3: [0, 0, 288]
  - kite 4: [1.538842, -2.118034, 72]
  - kite 5: [2.489898, 0.809017, 288]
  - kite 6: [0, 0, 216]
  - kite 7: [0, 0, 144]
  - kite 8: [1.538842, -2.118034, 216]
  - kite 9: [2.489898, 0.809017, 144]
  - dart 3: [-0.951057, -1.309017, 288]
  - dart 4: [0, 1.618034, 144]
  - dart 5: [3.077684, -1.618034, 72]
  - dart 6: [3.440955, -0.5]
  - kite 10: [1.538842, -2.118034]
  - kite 11: [-1.538842, -2.118034, 360]
  - kite 12: [0, 2.618034, 360]
  - kite 13: [2.489898, 0.809017]
`;export{n as default};
