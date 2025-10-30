const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-48x40-1
title: Thirteen in a 48 by 40
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 19
click: 90
room: { rect: [1, 0.83333333] }
loading: everywhere
margin: 0.001
pieces:
  piece-7x28: { rect: [0.14583333, 0.58333333], count: 1 }
  piece-13x32: { rect: [0.27083333, 0.66666667], count: 1 }
  piece-4x24: { rect: [0.08333333, 0.5], count: 1 }
  piece-8x11: { rect: [0.16666667, 0.22916667], count: 1 }
  piece-8x24: { rect: [0.16666667, 0.5], count: 1 }
  piece-4x36: { rect: [0.08333333, 0.75], count: 2 }
  piece-4x20: { rect: [0.08333333, 0.41666667], count: 2 }
  piece-12x21: { rect: [0.25, 0.4375], count: 1 }
  piece-4x19: { rect: [0.08333333, 0.39583333], count: 1 }
  piece-4x28: { rect: [0.08333333, 0.58333333], count: 1 }
  piece-4x11: { rect: [0.08333333, 0.22916667], count: 1 }
goals: [{ in: room }]
solution:
  - piece-7x28: [0.91666667, 0.60416667, 90]
  - piece-13x32: [0.75, 0.16666667, 90]
  - piece-4x24: [0.5, 0, 90]
  - piece-8x11: [0.16666667, 0.52083333]
  - piece-8x24: [1, 0, 90]
  - piece-4x36 1: [0, 0.08333333]
  - piece-4x20 1: [0.5, 0.08333333, 90]
  - piece-12x21: [0.75, 0.16666667]
  - piece-4x19: [0.08333333, 0.4375]
  - piece-4x28: [0.75, 0.4375, 90]
  - piece-4x20 2: [0.75, 0.52083333, 90]
  - piece-4x11: [0.91666667, 0.60416667]
  - piece-4x36 2: [0.91666667, 0.75, 90]
`;export{e as default};
