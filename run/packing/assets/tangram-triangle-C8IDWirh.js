const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-triangle
title: The triangle
game: tangram
task: Fill the triangle with all seven pieces.
order: 12
click: 45
room:
  polygon: [[0, 0], [4, 0], [4, 4]]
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
  - large 1: [2, 0, 90]
  - large 2: [2, 0]
  - slant: [4, 0, 90]
  - middle: [3, 1, 90]
  - small 1: [4, 2, 180]
  - square: [3, 2]
  - small 2: [4, 3, 90]
ways:
  - { large 1: [2, 0, 90], middle: [2, 0], small 1: [2, 1, -90], slant: [4, 0, 90],
      square: [2, 1], small 2: [4, 2, 180], large 2: [4, 2, 90] }
  - { large 1: [2, 0, 90], small 1: [2, 0], square: [3, 0], slant: [3, 0, 90],
      small 2: [4, 1, 90], middle: [4, 2, 180], large 2: [4, 2, 90] }
  - { large 1: [2, 0, 90], square: [2, 0], small 1: [3, 0], middle: [4, 0, 90],
      slant: [2, 1], small 2: [2, 2, -90], large 2: [4, 2, 90] }
  - { large 1: [2, 0, 90], slant: [2, 0], middle: [2, 2, -90], small 1: [4, 0, 90],
      square: [3, 1], small 2: [3, 2, 180], large 2: [4, 2, 90] }
  - { slant: [0, 0], small 1: [2, 0, 90], square: [2, 0], small 2: [3, 0],
      large 1: [4, 2, 180], middle: [1, 1], large 2: [4, 2, 90] }
`;export{n as default};
