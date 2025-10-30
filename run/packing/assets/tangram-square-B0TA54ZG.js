const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-square
title: The square
game: tangram
task: Fill the square with all seven pieces.
order: 10
click: 45
room:
  polygon: [[2, 0], [4, 2], [2, 4], [0, 2]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.002
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - large 1: [2, 2, -90]
  - large 2: [2, 2, -180]
  - slant: [0, 2]
  - small 1: [2, 2, 90]
  - square: [2, 2]
  - small 2: [3, 2]
  - middle: [1, 3]
`;export{n as default};
