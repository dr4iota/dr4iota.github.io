const l=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-ramp
title: The ramp
game: tangram
task: Fill the ramp with all seven pieces.
order: 15
click: 45
room:
  polygon: [[0, 0], [5, 0], [3, 2], [0, 2]]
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
  - large 1: [0, 0]
  - middle: [2, 0]
  - small 1: [2, 1, -90]
  - large 2: [2, 2, 180]
  - small 2: [4, 0]
  - slant: [4, 0, 90]
  - square: [2, 1]
ways:
  - { large 1: [0, 0], square: [2, 0], small 1: [2, 1, 180], large 2: [3, 0],
      slant: [1, 1], middle: [2, 2, 180], small 2: [3, 1, 90] }
  - { large 1: [0, 0], square: [2, 0], slant: [2, 0, 90], large 2: [3, 0],
      small 1: [1, 2, 180], small 2: [3, 1, 90], middle: [3, 2, 180] }
  - { large 1: [0, 0], slant: [2, 0], small 1: [2, 1, -90], large 2: [2, 2, 180],
      middle: [3, 0], square: [2, 1], small 2: [3, 1] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], middle: [2, 0], small 1: [2, 1, -90],
      small 2: [4, 0], slant: [4, 0, 90], square: [2, 1] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], slant: [2, 0], small 1: [2, 1, -90],
      middle: [3, 0], square: [2, 1], small 2: [3, 1] }
  - { middle: [0, 0], large 1: [0, 2, -90], square: [2, 0], small 1: [2, 1, 180],
      large 2: [3, 0], slant: [1, 1], small 2: [3, 1, 90] }
  - { middle: [0, 0], small 1: [0, 1, -90], small 2: [2, 0], slant: [2, 0, 90],
      large 1: [3, 0], large 2: [3, 2, 180], square: [0, 1] }
  - { small 1: [0, 0], large 1: [3, 0, 90], middle: [2, 1, 180], large 2: [3, 0],
      square: [0, 1], slant: [1, 1], small 2: [1, 2, -90] }
  - { small 1: [1, 0, 90], large 1: [0, 2, -90], square: [1, 0], small 2: [2, 0],
      large 2: [3, 0], middle: [3, 0, 90], slant: [1, 1] }
  - { square: [0, 0], large 1: [3, 0, 90], small 1: [1, 1, -90], large 2: [3, 0],
      small 2: [0, 1], slant: [1, 1], middle: [2, 2, 180] }
  - { slant: [0, 0], large 1: [0, 2, -90], middle: [1, 0], large 2: [3, 0],
      small 1: [3, 1, 180], small 2: [2, 1, 90], square: [2, 1] }
  - { slant: [0, 0], large 1: [0, 2, -90], small 1: [2, 0, 90], square: [2, 0],
      large 2: [3, 0], middle: [1, 1], small 2: [3, 2, 180] }
  - { slant: [0, 0], middle: [0, 2, -90], large 1: [3, 0, 90], large 2: [3, 0],
      square: [1, 1], small 1: [1, 2, 180], small 2: [2, 2, -90] }
  - { slant: [0, 0], small 1: [0, 1, -90], large 1: [3, 0, 90], large 2: [3, 0],
      square: [0, 1], small 2: [1, 1], middle: [3, 2, 180] }
  - { slant: [0, 0], small 1: [0, 1, -90], middle: [1, 0], large 1: [3, 0],
      large 2: [3, 2, 180], square: [0, 1], small 2: [1, 1] }
  - { large 1: [0, 0], middle: [2, 0], small 1: [2, 1, -90], large 2: [2, 2, 180],
      slant: [3, 1, -180, over], square: [2, 1], small 2: [3, 1] }
  - { large 1: [0, 0], small 1: [3, 0, 90], middle: [2, 2, -90], large 2: [2, 2, 180],
      square: [3, 0], small 2: [4, 0], slant: [2, 2, -180, over] }
  - { large 1: [0, 0], small 1: [3, 0, 90], middle: [3, 1, 180], large 2: [3, 0],
      slant: [0, 2, 180, over], square: [2, 1], small 2: [2, 2, 180] }
  - { large 1: [0, 0], square: [2, 0], large 2: [2, 2, 180], middle: [3, 0],
      small 1: [3, 1, -90], small 2: [2, 1], slant: [2, 2, -180, over] }
  - { large 1: [0, 0], square: [2, 0], large 2: [2, 2, 180], small 1: [3, 0],
      slant: [3, 1, -180, over], middle: [2, 1], small 2: [2, 2, -90] }
  - { large 1: [0, 0], square: [2, 0], small 1: [2, 1, 180], large 2: [3, 0],
      slant: [0, 2, 180, over], small 2: [3, 1, 90], middle: [3, 2, 180] }
  - { large 1: [0, 0], slant: [1, 1, -180, over], large 2: [3, 0], middle: [3, 0, 90],
      square: [1, 1], small 1: [1, 2, -180], small 2: [2, 2, -90] }
  - { large 1: [0, 0], slant: [1, 1, -180, over], large 2: [3, 0], small 1: [3, 1, 180],
      small 2: [2, 1, 90], middle: [2, 2, -180], square: [2, 1] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], middle: [2, 0], small 1: [2, 1, -90],
      slant: [3, 1, -180, over], square: [2, 1], small 2: [3, 1] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], small 1: [3, 0, 90], middle: [2, 2, -90],
      square: [3, 0], small 2: [4, 0], slant: [2, 2, -180, over] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], square: [2, 0], middle: [3, 0],
      small 1: [3, 1, -90], small 2: [2, 1], slant: [2, 2, -180, over] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], square: [2, 0], small 1: [3, 0],
      slant: [3, 1, -180, over], middle: [2, 1], small 2: [2, 2, -90] }
  - { middle: [0, 0], large 1: [0, 2, -90], slant: [1, 1, -180, over], large 2: [3, 0],
      small 1: [3, 1, 180], small 2: [2, 1, 90], square: [2, 1] }
  - { middle: [0, 0], small 1: [0, 1, -90], slant: [1, 1, -180, over], large 1: [3, 0],
      large 2: [3, 2, 180], square: [0, 1], small 2: [1, 1] }
  - { small 1: [1, 0, 90], large 1: [0, 2, -90], middle: [1, 0], slant: [2, 2, 90, over],
      large 2: [3, 0], small 2: [3, 1, 180], square: [2, 1] }
  - { small 1: [1, 0, 90], middle: [0, 2, -90], square: [1, 0], small 2: [2, 0],
      large 1: [3, 0], large 2: [3, 2, 180], slant: [0, 2, -180, over] }
  - { square: [0, 0], large 1: [3, 0, 90], small 1: [1, 1, -90], large 2: [3, 0],
      small 2: [0, 1], slant: [0, 2, 180, over], middle: [3, 2, 180] }
  - { square: [0, 0], large 1: [3, 0, 90], slant: [2, 2, 90, over], large 2: [3, 0],
      small 1: [0, 1], middle: [2, 2, 180], small 2: [2, 2, -90] }
  - { square: [0, 0], middle: [1, 0], small 1: [1, 1, -90], large 1: [3, 0],
      large 2: [3, 2, 180], small 2: [0, 1], slant: [0, 2, -180, over] }
  - { square: [0, 0], small 1: [1, 0], slant: [1, 1, -180, over], large 1: [3, 0],
      large 2: [3, 2, 180], middle: [0, 1], small 2: [0, 2, -90] }
`;export{l as default};
