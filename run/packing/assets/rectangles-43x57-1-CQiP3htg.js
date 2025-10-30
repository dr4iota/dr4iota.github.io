const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-43x57-1
title: Ten in a 43 by 57
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 16
click: 90
room: { rect: [0.75438596, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-10x19: { rect: [0.1754386, 0.33333333], count: 1 }
  piece-22x24: { rect: [0.38596491, 0.42105263], count: 1 }
  piece-12x15: { rect: [0.21052632, 0.26315789], count: 1 }
  piece-20x31: { rect: [0.35087719, 0.54385965], count: 1 }
  piece-5x42: { rect: [0.0877193, 0.73684211], count: 1 }
  piece-5x7: { rect: [0.0877193, 0.12280702], count: 1 }
  piece-15x19: { rect: [0.26315789, 0.33333333], count: 1 }
  piece-6x27: { rect: [0.10526316, 0.47368421], count: 1 }
  piece-5x13: { rect: [0.0877193, 0.22807018], count: 1 }
  piece-8x22: { rect: [0.14035088, 0.38596491], count: 1 }
goals: [{ in: room }]
solution:
  - piece-10x19: [0.42105263, 0.35087719, 90]
  - piece-22x24: [0.61403509, 0.61403509, 90]
  - piece-12x15: [0, 0]
  - piece-20x31: [0.75438596, 0, 90]
  - piece-5x42: [0, 0.26315789]
  - piece-5x7: [0.21052632, 0.26315789, 90]
  - piece-15x19: [0.75438596, 0.35087719, 90]
  - piece-6x27: [0.0877193, 0.52631579]
  - piece-5x13: [0.42105263, 0.52631579, 90]
  - piece-8x22: [0.61403509, 0.61403509]
`;export{e as default};
