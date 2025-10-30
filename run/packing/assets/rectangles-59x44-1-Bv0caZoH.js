const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-59x44-1
title: Six in a 59 by 44
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 11
click: 90
room: { rect: [1, 0.74576271] }
loading: everywhere
margin: 0.001
pieces:
  piece-19x28: { rect: [0.3220339, 0.47457627], count: 1 }
  piece-15x24: { rect: [0.25423729, 0.40677966], count: 1 }
  piece-25x35: { rect: [0.42372881, 0.59322034], count: 1 }
  piece-12x29: { rect: [0.20338983, 0.49152542], count: 1 }
  piece-10x12: { rect: [0.16949153, 0.20338983], count: 1 }
  piece-19x19: { rect: [0.3220339, 0.3220339], count: 1 }
goals: [{ in: room }]
solution:
  - piece-19x28: [0.6779661, 0.42372881, 90]
  - piece-15x24: [0.40677966, 0, 90]
  - piece-25x35: [1, 0, 90]
  - piece-12x29: [0, 0.25423729]
  - piece-10x12: [0.40677966, 0.25423729, 90]
  - piece-19x19: [0.6779661, 0.42372881]
`;export{e as default};
