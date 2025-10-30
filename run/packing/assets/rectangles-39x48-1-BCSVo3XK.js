const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-39x48-1
title: Fifteen in a 39 by 48
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 20
click: 90
room: { rect: [0.8125, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-8x12: { rect: [0.16666667, 0.25], count: 2 }
  piece-9x22: { rect: [0.1875, 0.45833333], count: 1 }
  piece-11x21: { rect: [0.22916667, 0.4375], count: 1 }
  piece-13x18: { rect: [0.27083333, 0.375], count: 1 }
  piece-7x26: { rect: [0.14583333, 0.54166667], count: 1 }
  piece-5x14: { rect: [0.10416667, 0.29166667], count: 1 }
  piece-4x30: { rect: [0.08333333, 0.625], count: 1 }
  piece-8x11: { rect: [0.16666667, 0.22916667], count: 1 }
  piece-3x10: { rect: [0.0625, 0.20833333], count: 1 }
  piece-3x27: { rect: [0.0625, 0.5625], count: 1 }
  piece-7x22: { rect: [0.14583333, 0.45833333], count: 1 }
  piece-3x5: { rect: [0.0625, 0.10416667], count: 1 }
  piece-3x19: { rect: [0.0625, 0.39583333], count: 1 }
  piece-10x22: { rect: [0.20833333, 0.45833333], count: 1 }
goals: [{ in: room }]
solution:
  - piece-8x12 1: [0.75, 0.4375, 90]
  - piece-9x22: [0.6875, 0.60416667, 90]
  - piece-8x12 2: [0.33333333, 0.375, 90]
  - piece-11x21: [0.70833333, 0.14583333, 90]
  - piece-13x18: [0, 0]
  - piece-7x26: [0.8125, 0, 90]
  - piece-5x14: [0.70833333, 0.14583333]
  - piece-4x30: [0, 0.375]
  - piece-8x11: [0.33333333, 0.375]
  - piece-3x10: [0.70833333, 0.375, 90]
  - piece-3x27: [0.75, 0.4375]
  - piece-7x22: [0.08333333, 0.54166667]
  - piece-3x5: [0.33333333, 0.54166667, 90]
  - piece-3x19: [0.6875, 0.60416667]
  - piece-10x22: [0.6875, 0.79166667, 90]
`;export{e as default};
