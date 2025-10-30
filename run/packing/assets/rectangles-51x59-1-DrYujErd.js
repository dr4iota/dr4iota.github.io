const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-51x59-1
title: Seven in a 51 by 59
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 13
click: 90
room: { rect: [0.86440678, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-22x24: { rect: [0.37288136, 0.40677966], count: 1 }
  piece-23x33: { rect: [0.38983051, 0.55932203], count: 1 }
  piece-14x31: { rect: [0.23728814, 0.52542373], count: 1 }
  piece-16x29: { rect: [0.27118644, 0.49152542], count: 1 }
  piece-4x43: { rect: [0.06779661, 0.72881356], count: 1 }
  piece-8x11: { rect: [0.13559322, 0.18644068], count: 1 }
  piece-12x47: { rect: [0.20338983, 0.79661017], count: 1 }
goals: [{ in: room }]
solution:
  - piece-22x24: [0.49152542, 0]
  - piece-23x33: [0.86440678, 0.40677966, 90]
  - piece-14x31: [0.06779661, 0.27118644]
  - piece-16x29: [0.49152542, 0, 90]
  - piece-4x43: [0, 0.27118644]
  - piece-8x11: [0.49152542, 0.27118644, 90]
  - piece-12x47: [0.86440678, 0.79661017, 90]
`;export{e as default};
