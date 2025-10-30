const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-43x53-1
title: Seventeen in a 43 by 53
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 21
click: 90
room: { rect: [0.81132075, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-10x23: { rect: [0.18867925, 0.43396226], count: 1 }
  piece-10x19: { rect: [0.18867925, 0.35849057], count: 2 }
  piece-20x25: { rect: [0.37735849, 0.47169811], count: 1 }
  piece-7x15: { rect: [0.13207547, 0.28301887], count: 1 }
  piece-5x13: { rect: [0.09433962, 0.24528302], count: 1 }
  piece-4x30: { rect: [0.0754717, 0.56603774], count: 1 }
  piece-5x23: { rect: [0.09433962, 0.43396226], count: 1 }
  piece-3x48: { rect: [0.05660377, 0.90566038], count: 1 }
  piece-6x29: { rect: [0.11320755, 0.54716981], count: 1 }
  piece-3x29: { rect: [0.05660377, 0.54716981], count: 1 }
  piece-3x20: { rect: [0.05660377, 0.37735849], count: 1 }
  piece-4x26: { rect: [0.0754717, 0.49056604], count: 1 }
  piece-5x10: { rect: [0.09433962, 0.18867925], count: 1 }
  piece-3x18: { rect: [0.05660377, 0.33962264], count: 1 }
  piece-4x10: { rect: [0.0754717, 0.18867925], count: 1 }
  piece-3x17: { rect: [0.05660377, 0.32075472], count: 1 }
goals: [{ in: room }]
solution:
  - piece-10x23: [0.54716981, 0.50943396]
  - piece-10x19 1: [0.16981132, 0.56603774]
  - piece-20x25: [0.71698113, 0.0754717, 90]
  - piece-7x15: [0.41509434, 0.66037736]
  - piece-10x19 2: [0.05660377, 0.09433962]
  - piece-5x13: [0.24528302, 0, 90]
  - piece-4x30: [0.81132075, 0, 90]
  - piece-5x23: [0.71698113, 0.0754717]
  - piece-3x48: [0, 0.09433962]
  - piece-6x29: [0.05660377, 0.45283019]
  - piece-3x29: [0.71698113, 0.45283019, 90]
  - piece-3x20: [0.54716981, 0.50943396, 90]
  - piece-4x26: [0.73584906, 0.50943396]
  - piece-5x10: [0.54716981, 0.56603774, 90]
  - piece-3x18: [0.35849057, 0.66037736]
  - piece-4x10: [0.35849057, 0.9245283, 90]
  - piece-3x17: [0.73584906, 0.94339623, 90]
`;export{e as default};
