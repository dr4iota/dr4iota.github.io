const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-60x64-1
title: Nine in a 60 by 64
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 15
click: 90
room: { rect: [0.9375, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-22x24: { rect: [0.34375, 0.375], count: 1 }
  piece-23x33: { rect: [0.359375, 0.515625], count: 1 }
  piece-14x31: { rect: [0.21875, 0.484375], count: 1 }
  piece-21x29: { rect: [0.328125, 0.453125], count: 1 }
  piece-5x31: { rect: [0.078125, 0.484375], count: 1 }
  piece-9x59: { rect: [0.140625, 0.921875], count: 1 }
  piece-4x43: { rect: [0.0625, 0.671875], count: 1 }
  piece-8x11: { rect: [0.125, 0.171875], count: 1 }
  piece-12x47: { rect: [0.1875, 0.734375], count: 1 }
goals: [{ in: room }]
solution:
  - piece-22x24: [0.453125, 0.078125]
  - piece-23x33: [0.796875, 0.453125, 90]
  - piece-14x31: [0.0625, 0.328125]
  - piece-21x29: [0.453125, 0, 90]
  - piece-5x31: [0.9375, 0, 90]
  - piece-9x59: [0.796875, 0.078125]
  - piece-4x43: [0, 0.328125]
  - piece-8x11: [0.453125, 0.328125, 90]
  - piece-12x47: [0.796875, 0.8125, 90]
`;export{e as default};
