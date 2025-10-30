const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-42x54-1
title: Twelve in a 42 by 54
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 18
click: 90
room: { rect: [0.77777778, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-18x24: { rect: [0.33333333, 0.44444444], count: 1 }
  piece-8x19: { rect: [0.14814815, 0.35185185], count: 1 }
  piece-11x19: { rect: [0.2037037, 0.35185185], count: 1 }
  piece-6x17: { rect: [0.11111111, 0.31481481], count: 1 }
  piece-9x30: { rect: [0.16666667, 0.55555556], count: 1 }
  piece-9x13: { rect: [0.16666667, 0.24074074], count: 1 }
  piece-3x41: { rect: [0.05555556, 0.75925926], count: 1 }
  piece-15x36: { rect: [0.27777778, 0.66666667], count: 1 }
  piece-9x12: { rect: [0.16666667, 0.22222222], count: 1 }
  piece-5x13: { rect: [0.09259259, 0.24074074], count: 1 }
  piece-5x16: { rect: [0.09259259, 0.2962963], count: 1 }
  piece-5x14: { rect: [0.09259259, 0.25925926], count: 1 }
goals: [{ in: room }]
solution:
  - piece-18x24: [0.44444444, 0, 90]
  - piece-8x19: [0.62962963, 0.55555556, 90]
  - piece-11x19: [0.72222222, 0.7962963, 90]
  - piece-6x17: [0.61111111, 0.24074074]
  - piece-9x30: [0.44444444, 0]
  - piece-9x13: [0.61111111, 0]
  - piece-3x41: [0.72222222, 0.24074074]
  - piece-15x36: [0, 0.33333333]
  - piece-9x12: [0.27777778, 0.33333333]
  - piece-5x13: [0.62962963, 0.55555556]
  - piece-5x16: [0.27777778, 0.7037037]
  - piece-5x14: [0.62962963, 0.7037037, 90]
`;export{e as default};
