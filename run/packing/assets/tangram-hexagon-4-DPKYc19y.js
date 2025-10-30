const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-hexagon-4
title: Hexagon 4
game: tangram
task: Fill the hexagon with all seven pieces.
order: 22
click: 45
room:
  polygon: [[2, 0], [4, 0], [4, 1], [2, 3], [0, 3], [0, 2]]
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
  - large 1: [2, 0]
  - large 2: [2, 2, 180]
  - slant: [4, 0, 90]
  - small 1: [3, 2, 180]
  - square: [0, 2]
  - middle: [1, 2]
  - small 2: [1, 3, -90]
ways:
  - { large 1: [2, 0], large 2: [2, 2, 180], small 1: [4, 1, 180],
      slant: [2, 2, 180, over], square: [0, 2], middle: [1, 2], small 2: [1, 3, -90] }
`;export{n as default};
