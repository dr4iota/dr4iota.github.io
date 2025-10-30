const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-38x44-1
title: Nineteen in a 38 by 44
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 22
click: 90
room: { rect: [0.86363636, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-5x19: { rect: [0.11363636, 0.43181818], count: 2 }
  piece-8x13: { rect: [0.18181818, 0.29545455], count: 1 }
  piece-12x13: { rect: [0.27272727, 0.29545455], count: 1 }
  piece-7x18: { rect: [0.15909091, 0.40909091], count: 1 }
  piece-5x5: { rect: [0.11363636, 0.11363636], count: 1 }
  piece-6x30: { rect: [0.13636364, 0.68181818], count: 1 }
  piece-5x9: { rect: [0.11363636, 0.20454545], count: 1 }
  piece-3x23: { rect: [0.06818182, 0.52272727], count: 1 }
  piece-4x9: { rect: [0.09090909, 0.20454545], count: 1 }
  piece-4x23: { rect: [0.09090909, 0.52272727], count: 1 }
  piece-8x8: { rect: [0.18181818, 0.18181818], count: 1 }
  piece-11x16: { rect: [0.25, 0.36363636], count: 1 }
  piece-3x3: { rect: [0.06818182, 0.06818182], count: 1 }
  piece-3x22: { rect: [0.06818182, 0.5], count: 1 }
  piece-3x14: { rect: [0.06818182, 0.31818182], count: 1 }
  piece-6x14: { rect: [0.13636364, 0.31818182], count: 1 }
  piece-10x13: { rect: [0.22727273, 0.29545455], count: 1 }
  piece-6x13: { rect: [0.13636364, 0.29545455], count: 1 }
goals: [{ in: room }]
solution:
  - piece-5x19 1: [0.56818182, 0.31818182, 90]
  - piece-8x13: [0.36363636, 0.68181818, 90]
  - piece-12x13: [0.79545455, 0.5, 90]
  - piece-7x18: [0.75, 0.06818182, 90]
  - piece-5x5: [0.22727273, 0.11363636]
  - piece-6x30: [0, 0]
  - piece-5x9: [0.34090909, 0, 90]
  - piece-3x23: [0.86363636, 0, 90]
  - piece-5x19 2: [0.75, 0.06818182]
  - piece-4x9: [0.13636364, 0.11363636]
  - piece-4x23: [0.75, 0.22727273, 90]
  - piece-8x8: [0.56818182, 0.31818182]
  - piece-11x16: [0.5, 0.43181818, 90]
  - piece-3x3: [0.5, 0.43181818]
  - piece-3x22: [0.79545455, 0.5]
  - piece-3x14: [0, 0.68181818]
  - piece-6x14: [0.36363636, 0.68181818]
  - piece-10x13: [0.79545455, 0.77272727, 90]
  - piece-6x13: [0.36363636, 0.86363636, 90]
`;export{e as default};
