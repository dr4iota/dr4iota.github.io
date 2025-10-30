const l=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-steep-ramp
title: The steep ramp
game: tangram
task: Fill the steep ramp with all seven pieces.
order: 16
click: 45
room:
  polygon: [[0, 0], [4, 0], [5, 1], [3, 3]]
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
  - large 1: [2, 0, 90]
  - small 1: [2, 0]
  - square: [3, 0]
  - slant: [3, 0, 90]
  - small 2: [4, 1, -90]
  - large 2: [3, 1]
  - middle: [3, 1, 90]
ways:
  - { large 1: [2, 0, 90], small 1: [2, 0], slant: [3, 0], middle: [4, 1, 180],
      square: [2, 1], large 2: [3, 1], small 2: [3, 2, 90] }
  - { large 1: [2, 0, 90], square: [2, 0], slant: [3, 0], small 1: [3, 1, -90],
      small 2: [2, 1], large 2: [3, 1], middle: [3, 1, 90] }
  - { middle: [0, 0], square: [2, 0], small 1: [2, 1, 180], slant: [3, 0],
      small 2: [3, 1, -90], large 1: [3, 1, 90], large 2: [3, 1] }
  - { small 1: [1, 0, 90], square: [1, 0], small 2: [2, 0], slant: [3, 0],
      middle: [4, 1, 180], large 1: [3, 1, 90], large 2: [3, 1] }
  - { slant: [0, 0], middle: [1, 0], square: [3, 0], small 1: [3, 1, 180],
      small 2: [4, 1, -90], large 1: [3, 1, 90], large 2: [3, 1] }
  - { slant: [0, 0], small 1: [2, 0, 90], square: [2, 0], small 2: [3, 0],
      middle: [5, 1, 180], large 1: [3, 1, 90], large 2: [3, 1] }
  - { large 1: [2, 0, 90], small 1: [2, 0], square: [3, 0], middle: [3, 0, 90],
      small 2: [4, 1, -90], slant: [3, 3, 90, over], large 2: [3, 1] }
  - { large 1: [2, 0, 90], small 1: [2, 0], slant: [2, 1, -180, over],
      middle: [5, 1, 180], square: [2, 1], large 2: [3, 1], small 2: [3, 2, 90] }
  - { large 1: [2, 0, 90], square: [2, 0], small 1: [3, 0], middle: [5, 1, 180],
      small 2: [3, 1, 90], slant: [3, 3, 90, over], large 2: [3, 1] }
  - { middle: [0, 0], slant: [1, 1, -180, over], square: [3, 0], small 1: [3, 1, 180],
      small 2: [4, 1, -90], large 1: [3, 1, 90], large 2: [3, 1] }
  - { small 1: [1, 0, 90], square: [1, 0], small 2: [2, 0], slant: [2, 1, -180, over],
      middle: [5, 1, 180], large 1: [3, 1, 90], large 2: [3, 1] }
`;export{l as default};
