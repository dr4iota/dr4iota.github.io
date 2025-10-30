const l=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-pentagon-1
title: Pentagon 1
game: tangram
task: Fill the pentagon with all seven pieces.
order: 17
click: 45
room:
  polygon: [[0, 0], [4, 0], [4, 1], [2, 3], [0, 1]]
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
  - small 1: [0, 0]
  - slant: [1, 0]
  - middle: [2, 1, 180]
  - small 2: [3, 0, 90]
  - square: [3, 0]
  - large 1: [2, 1, 90]
  - large 2: [2, 1]
ways:
  - { square: [0, 0], large 1: [1, 0], small 1: [3, 0], large 2: [3, 2, 180],
      slant: [4, 0, 90], small 2: [1, 1, 90], middle: [1, 2] }
  - { square: [0, 0], large 1: [3, 0, 90], large 2: [1, 2, -90], small 1: [3, 0],
      slant: [4, 0, 90], small 2: [1, 1, 90], middle: [1, 2] }
  - { square: [0, 0], large 1: [3, 0, 90], small 1: [1, 1, -90], small 2: [3, 0],
      slant: [4, 0, 90], large 2: [2, 1, 90], middle: [2, 3, -90] }
  - { square: [0, 0], small 1: [1, 0], slant: [2, 0], middle: [3, 1, 180],
      small 2: [4, 0, 90], large 1: [2, 1, 90], large 2: [2, 1] }
  - { square: [0, 0], slant: [1, 0], small 1: [1, 1, -90], middle: [2, 0],
      small 2: [4, 1, 180], large 1: [2, 1, 90], large 2: [2, 1] }
  - { slant: [0, 0], small 1: [0, 1, -90], large 1: [3, 0, 90], square: [3, 0],
      large 2: [2, 1, 90], middle: [2, 3, -90], small 2: [3, 1] }
  - { slant: [0, 0], small 1: [0, 1, -90], middle: [1, 0], square: [3, 0],
      small 2: [3, 1, 180], large 1: [2, 1, 90], large 2: [2, 1] }
`;export{l as default};
