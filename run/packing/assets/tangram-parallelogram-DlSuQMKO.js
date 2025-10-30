const l=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-parallelogram
title: The parallelogram
game: tangram
task: Fill the parallelogram with all seven pieces.
order: 13
click: 45
room:
  polygon: [[0, 0], [4, 0], [6, 2], [2, 2]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.003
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
  - middle: [5, 1, 180]
  - square: [3, 1]
  - small 1: [3, 2, 180]
  - slant: [4, 1]
  - small 2: [4, 2, -90]
ways:
  - { large 1: [2, 0, 90], middle: [2, 0], small 1: [2, 1, -90], large 2: [4, 2, -90],
      slant: [4, 0, 90], square: [2, 1], small 2: [4, 2, 180] }
  - { large 1: [2, 0, 90], square: [2, 0], small 1: [3, 0], large 2: [4, 2, -90],
      middle: [4, 0, 90], slant: [2, 1], small 2: [2, 2, -90] }
  - { large 1: [2, 0, 90], large 2: [2, 0], middle: [5, 1, 180], slant: [2, 2, 180, over],
      square: [4, 1], small 1: [4, 2, 180], small 2: [5, 2, -90] }
  - { large 1: [2, 0, 90], middle: [2, 0], slant: [3, 2, 90, over], large 2: [4, 2, -90],
      small 1: [4, 1, 180], small 2: [2, 2, -90], square: [3, 1] }
  - { large 1: [2, 0, 90], small 1: [2, 0], slant: [2, 1, -180, over],
      large 2: [4, 2, -90], middle: [4, 0, 90], square: [2, 1], small 2: [3, 2, -90] }
`;export{l as default};
