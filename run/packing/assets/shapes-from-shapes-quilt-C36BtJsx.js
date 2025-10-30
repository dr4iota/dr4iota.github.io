const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: shapes-from-shapes-quilt
title: Mrs. Perkins's quilt
game: shapes-from-shapes
task: Fill the square with eleven smaller ones.
about: >-
  A puzzle by Henry Ernest Dudeney: a quilt of 13 by 13 patches is to be taken apart into as few
  squares as possible. Eleven is the best that can be done.
order: 15
click: 90
room:
  polygon: [[0, 0], [13, 0], [13, 13], [0, 13]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0065
pieces:
  square-7: { polygon: [[0, 0], [7, 0], [7, 7], [0, 7]] }
  square-6: { polygon: [[0, 0], [6, 0], [6, 6], [0, 6]], count: 2 }
  square-4: { polygon: [[0, 0], [4, 0], [4, 4], [0, 4]] }
  square-3: { polygon: [[0, 0], [3, 0], [3, 3], [0, 3]], count: 2 }
  square-2: { polygon: [[0, 0], [2, 0], [2, 2], [0, 2]], count: 3 }
  square-1: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]], count: 2 }
goals: [{ in: room }]
solution:
  - square-7: [0, 0]
  - square-6 1: [7, 0]
  - square-2 1: [7, 6]
  - square-4: [9, 6]
  - square-6 2: [0, 7]
  - square-1 1: [6, 7]
  - square-3 1: [6, 8]
  - square-1 2: [9, 10]
  - square-3 2: [10, 10]
  - square-2 2: [6, 11]
  - square-2 3: [8, 11]
`;export{e as default};
