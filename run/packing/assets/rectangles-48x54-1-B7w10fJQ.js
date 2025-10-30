const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-48x54-1
title: Seven in a 48 by 54
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 12
click: 90
room: { rect: [0.88888889, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-9x22: { rect: [0.16666667, 0.40740741], count: 1 }
  piece-14x19: { rect: [0.25925926, 0.35185185], count: 1 }
  piece-22x32: { rect: [0.40740741, 0.59259259], count: 1 }
  piece-24x26: { rect: [0.44444444, 0.48148148], count: 1 }
  piece-17x30: { rect: [0.31481481, 0.55555556], count: 1 }
  piece-3x22: { rect: [0.05555556, 0.40740741], count: 1 }
  piece-8x28: { rect: [0.14814815, 0.51851852], count: 1 }
goals: [{ in: room }]
solution:
  - piece-9x22: [0.40740741, 0.44444444]
  - piece-14x19: [0.40740741, 0.59259259, 90]
  - piece-22x32: [0, 0]
  - piece-24x26: [0.88888889, 0, 90]
  - piece-17x30: [0.57407407, 0.44444444]
  - piece-3x22: [0, 0.59259259]
  - piece-8x28: [0.57407407, 0.85185185, 90]
`;export{e as default};
