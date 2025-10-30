const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-49x46-1
title: Eleven in a 49 by 46
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 17
click: 90
room: { rect: [1, 0.93877551] }
loading: everywhere
margin: 0.001
pieces:
  piece-19x23: { rect: [0.3877551, 0.46938776], count: 1 }
  piece-7x24: { rect: [0.14285714, 0.48979592], count: 1 }
  piece-6x16: { rect: [0.12244898, 0.32653061], count: 1 }
  piece-12x38: { rect: [0.24489796, 0.7755102], count: 1 }
  piece-7x11: { rect: [0.14285714, 0.2244898], count: 1 }
  piece-4x39: { rect: [0.08163265, 0.79591837], count: 1 }
  piece-14x34: { rect: [0.28571429, 0.69387755], count: 1 }
  piece-5x28: { rect: [0.10204082, 0.57142857], count: 1 }
  piece-7x9: { rect: [0.14285714, 0.18367347], count: 1 }
  piece-11x15: { rect: [0.2244898, 0.30612245], count: 1 }
  piece-4x5: { rect: [0.08163265, 0.10204082], count: 1 }
goals: [{ in: room }]
solution:
  - piece-19x23: [0.28571429, 0.24489796]
  - piece-7x24: [0.7755102, 0.14285714]
  - piece-6x16: [0.91836735, 0.81632653, 90]
  - piece-12x38: [0.7755102, 0, 90]
  - piece-7x11: [1, 0, 90]
  - piece-4x39: [0.91836735, 0.14285714]
  - piece-14x34: [0, 0.24489796]
  - piece-5x28: [0.67346939, 0.24489796]
  - piece-7x9: [0.7755102, 0.63265306]
  - piece-11x15: [0.59183673, 0.71428571, 90]
  - piece-4x5: [0.59183673, 0.71428571]
`;export{e as default};
