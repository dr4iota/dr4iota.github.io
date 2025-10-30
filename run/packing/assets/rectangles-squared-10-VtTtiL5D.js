const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: rectangles-squared-10
title: Ten squares
game: rectangles
task: Fill the box with ten squares, each of another size.
about: >-
  The box is almost a square, but not quite: it is 105 by 104. Zbigniew Moroń published the
  first rectangles made of squares that are all different in 1925: one of nine squares, 33 by
  32, and one of ten, 65 by 47. Nine is the fewest possible.
order: 23
click: 90
room:
  polygon: [[0, 0], [105, 0], [105, 104], [0, 104]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0525
pieces:
  square-60: { polygon: [[0, 0], [60, 0], [60, 60], [0, 60]] }
  square-45: { polygon: [[0, 0], [45, 0], [45, 45], [0, 45]] }
  square-44: { polygon: [[0, 0], [44, 0], [44, 44], [0, 44]] }
  square-33: { polygon: [[0, 0], [33, 0], [33, 33], [0, 33]] }
  square-28: { polygon: [[0, 0], [28, 0], [28, 28], [0, 28]] }
  square-26: { polygon: [[0, 0], [26, 0], [26, 26], [0, 26]] }
  square-19: { polygon: [[0, 0], [19, 0], [19, 19], [0, 19]] }
  square-16: { polygon: [[0, 0], [16, 0], [16, 16], [0, 16]] }
  square-12: { polygon: [[0, 0], [12, 0], [12, 12], [0, 12]] }
  square-7: { polygon: [[0, 0], [7, 0], [7, 7], [0, 7]] }
goals: [{ in: room }]
solution:
  - square-60: [0, 0]
  - square-45: [60, 0]
  - square-19: [60, 45]
  - square-26: [79, 45]
  - square-44: [0, 60]
  - square-16: [44, 60]
  - square-12: [60, 64]
  - square-7: [72, 64]
  - square-33: [72, 71]
  - square-28: [44, 76]
`;export{e as default};
