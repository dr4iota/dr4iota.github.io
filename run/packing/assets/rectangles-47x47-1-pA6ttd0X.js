const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rectangle-gen.mjs, from a placement and a fill,
# checked before it was written.
id: rectangles-47x47-1
title: Five in a 47 by 47
game: rectangles
task: Fill the box with the rectangles, leaving no gap.
about: >-
  Some rectangles were placed in the box at random, and the rest of the box was filled by a
  randomized search, which kept the fill with the fewest stacked pairs. No straight line runs
  across the box. The fill shown is one way; others may exist.
order: 10
click: 90
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  piece-22x24: { rect: [0.46808511, 0.5106383], count: 1 }
  piece-23x33: { rect: [0.4893617, 0.70212766], count: 1 }
  piece-14x31: { rect: [0.29787234, 0.65957447], count: 1 }
  piece-16x25: { rect: [0.34042553, 0.53191489], count: 1 }
  piece-8x11: { rect: [0.17021277, 0.23404255], count: 1 }
goals: [{ in: room }]
solution:
  - piece-22x24: [0.53191489, 0]
  - piece-23x33: [1, 0.5106383, 90]
  - piece-14x31: [0, 0.34042553]
  - piece-16x25: [0.53191489, 0, 90]
  - piece-8x11: [0.53191489, 0.34042553, 90]
`;export{e as default};
