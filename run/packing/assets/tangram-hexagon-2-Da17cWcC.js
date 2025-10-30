const l=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-hexagon-2
title: Hexagon 2
game: tangram
task: Fill the hexagon with all seven pieces.
order: 20
click: 45
room:
  polygon: [[0, 0], [3, 0], [3, 2], [2, 3], [1, 3], [0, 2]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0015
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - large 1: [0, 0]
  - small 1: [2, 0]
  - large 2: [2, 2, 180]
  - small 2: [3, 1, 180]
  - square: [2, 1]
  - slant: [0, 2]
  - middle: [1, 2]
ways:
  - { large 1: [0, 0], small 1: [2, 0], slant: [2, 0, 90], large 2: [3, 2, 180],
      middle: [1, 1, 90], square: [1, 2], small 2: [2, 2] }
  - { large 1: [0, 0], small 1: [3, 0, 90], middle: [2, 2, -90], large 2: [2, 2, 180],
      slant: [3, 1, 90], small 2: [1, 2, 90], square: [1, 2] }
  - { large 1: [0, 0], small 1: [3, 0, 90], small 2: [2, 1, -90], large 2: [2, 2, 180],
      square: [2, 1], slant: [0, 2], middle: [1, 2] }
  - { large 1: [0, 0], square: [2, 0], large 2: [2, 2, 180], small 1: [2, 1],
      small 2: [3, 2, 180], slant: [0, 2], middle: [1, 2] }
  - { large 1: [0, 0], square: [2, 0], large 2: [2, 2, 180], small 1: [2, 1],
      slant: [3, 1, 90], middle: [0, 2], small 2: [2, 3, 180] }
  - { large 1: [0, 0], square: [2, 0], large 2: [2, 2, 180], small 1: [3, 1, 90],
      middle: [2, 3, -90], slant: [0, 2], small 2: [2, 2, 90] }
  - { large 1: [0, 0], square: [2, 0], large 2: [2, 2, 180], small 1: [3, 1, 90],
      small 2: [2, 2, -90], slant: [0, 2], middle: [1, 2] }
  - { large 1: [0, 0], square: [2, 0], small 1: [2, 1, 180], large 2: [1, 1],
      middle: [1, 1, 90], slant: [3, 1, 90], small 2: [2, 3, 180] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], small 1: [2, 0], small 2: [3, 1, 180],
      square: [2, 1], slant: [0, 2], middle: [1, 2] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], small 1: [3, 0, 90], middle: [2, 2, -90],
      slant: [3, 1, 90], small 2: [1, 2, 90], square: [1, 2] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], small 1: [3, 0, 90],
      small 2: [2, 1, -90], square: [2, 1], slant: [0, 2], middle: [1, 2] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], square: [2, 0], small 1: [2, 1],
      small 2: [3, 2, 180], slant: [0, 2], middle: [1, 2] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], square: [2, 0], small 1: [2, 1],
      slant: [3, 1, 90], middle: [0, 2], small 2: [2, 3, 180] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], square: [2, 0], small 1: [3, 1, 90],
      middle: [2, 3, -90], slant: [0, 2], small 2: [2, 2, 90] }
  - { large 1: [2, 0, 90], large 2: [0, 2, -90], square: [2, 0], small 1: [3, 1, 90],
      small 2: [2, 2, -90], slant: [0, 2], middle: [1, 2] }
  - { small 1: [0, 0], large 1: [1, 0], small 2: [1, 1, 180], large 2: [3, 2, 180],
      square: [0, 1], slant: [0, 2], middle: [1, 2] }
  - { small 1: [0, 0], large 1: [1, 0], slant: [1, 0, 90], large 2: [3, 2, 180],
      middle: [1, 1, 90], square: [1, 2], small 2: [2, 2] }
  - { small 1: [0, 0], large 1: [3, 0, 90], large 2: [1, 2, -90], small 2: [1, 1, 180],
      square: [0, 1], slant: [0, 2], middle: [1, 2] }
  - { small 1: [0, 0], large 1: [3, 0, 90], large 2: [1, 2, -90], slant: [1, 0, 90],
      middle: [1, 1, 90], square: [1, 2], small 2: [2, 2] }
  - { small 1: [1, 0, 90], small 2: [0, 1, -90], large 1: [1, 0], large 2: [3, 2, 180],
      square: [0, 1], slant: [0, 2], middle: [1, 2] }
  - { small 1: [1, 0, 90], small 2: [0, 1, -90], large 1: [3, 0, 90],
      large 2: [1, 2, -90], square: [0, 1], slant: [0, 2], middle: [1, 2] }
  - { square: [0, 0], large 1: [1, 0], large 2: [3, 2, 180], small 1: [0, 1],
      small 2: [1, 2, 180], slant: [0, 2], middle: [1, 2] }
  - { square: [0, 0], large 1: [1, 0], large 2: [3, 2, 180], small 1: [1, 1, 90],
      small 2: [0, 2, -90], slant: [0, 2], middle: [1, 2] }
  - { square: [0, 0], large 1: [3, 0, 90], large 2: [1, 2, -90], small 1: [0, 1],
      small 2: [1, 2, 180], slant: [0, 2], middle: [1, 2] }
  - { square: [0, 0], large 1: [3, 0, 90], large 2: [1, 2, -90], small 1: [1, 1, 90],
      small 2: [0, 2, -90], slant: [0, 2], middle: [1, 2] }
  - { square: [0, 0], large 1: [3, 0, 90], small 1: [1, 1, -90], large 2: [2, 1, 90],
      small 2: [0, 2, -90], middle: [2, 3, -90], slant: [0, 2] }
  - { slant: [0, 0], large 1: [0, 2, -90], large 2: [3, 0, 90], small 1: [2, 1, 90],
      middle: [2, 3, -90], small 2: [1, 2, 90], square: [1, 2] }
`;export{l as default};
