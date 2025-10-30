const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-hexagon-3
title: Hexagon 3
game: tangram
task: Fill the hexagon with all seven pieces.
order: 21
click: 45
room:
  polygon: [[1, 0], [4, 0], [5, 1], [4, 2], [1, 2], [0, 1]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0025
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - large 1: [1, 0]
  - middle: [1, 0, 90]
  - slant: [3, 0]
  - small 1: [3, 1, -90]
  - large 2: [3, 2, 180]
  - square: [3, 1]
  - small 2: [4, 1]
ways:
  - { large 1: [3, 0, 90], large 2: [1, 2, -90], middle: [1, 0, 90], slant: [3, 0],
      small 1: [3, 1, -90], square: [3, 1], small 2: [4, 1] }
`;export{n as default};
