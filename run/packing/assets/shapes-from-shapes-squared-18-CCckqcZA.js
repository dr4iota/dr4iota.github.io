const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: shapes-from-shapes-squared-18
title: Eighteen smaller squares
game: shapes-from-shapes
task: Fill the square with eighteen smaller ones.
about: >-
  Here some sizes are used twice. A square can also be made of squares that are all different.
  Roland Sprague was the first to publish one, in 1939, of 55 squares. A. J. W. Duijvestijn
  found one of twenty-one with a computer in 1978, and it cannot be done with fewer.
order: 18
click: 90
room:
  polygon: [[0, 0], [64, 0], [64, 64], [0, 64]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.032
pieces:
  square-29: { polygon: [[0, 0], [29, 0], [29, 29], [0, 29]] }
  square-27: { polygon: [[0, 0], [27, 0], [27, 27], [0, 27]] }
  square-23: { polygon: [[0, 0], [23, 0], [23, 23], [0, 23]] }
  square-21: { polygon: [[0, 0], [21, 0], [21, 21], [0, 21]] }
  square-16: { polygon: [[0, 0], [16, 0], [16, 16], [0, 16]], count: 2 }
  square-14: { polygon: [[0, 0], [14, 0], [14, 14], [0, 14]], count: 2 }
  square-12: { polygon: [[0, 0], [12, 0], [12, 12], [0, 12]], count: 2 }
  square-9: { polygon: [[0, 0], [9, 0], [9, 9], [0, 9]] }
  square-8: { polygon: [[0, 0], [8, 0], [8, 8], [0, 8]], count: 2 }
  square-7: { polygon: [[0, 0], [7, 0], [7, 7], [0, 7]], count: 2 }
  square-5: { polygon: [[0, 0], [5, 0], [5, 5], [0, 5]] }
  square-4: { polygon: [[0, 0], [4, 0], [4, 4], [0, 4]], count: 2 }
goals: [{ in: room }]
solution:
  - square-29: [0, 0]
  - square-21: [29, 0]
  - square-14 1: [50, 0]
  - square-7 1: [50, 14]
  - square-7 2: [57, 14]
  - square-8 1: [29, 21]
  - square-27: [37, 21]
  - square-23: [0, 29]
  - square-14 2: [23, 29]
  - square-9: [23, 43]
  - square-5: [32, 43]
  - square-16 1: [32, 48]
  - square-16 2: [48, 48]
  - square-12 1: [0, 52]
  - square-8 2: [12, 52]
  - square-12 2: [20, 52]
  - square-4 1: [12, 60]
  - square-4 2: [16, 60]
`;export{e as default};
