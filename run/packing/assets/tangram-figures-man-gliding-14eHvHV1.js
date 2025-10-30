const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-man-gliding
title: Without a foot
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  Henry Ernest Dudeney's paradox, from 1917: both men are made of all seven pieces, but only one
  has a foot. The other has the larger body, by just as much.
order: 15
click: 45
room:
  polygon: [[0, 0], [0.4, 0], [0.4, 1], [0.607107, 1], [-0.1, 1.707107], [-0.807107, 1],
    [-0.6, 1], [-0.6, 0], [0, 0], [-0.707107, -0.707107], [-2.12132, -0.707107],
    [-2.828427, -1.414214], [-1.414214, -1.414214], [-2.12132, -2.12132],
    [-1.414214, -2.828427], [-1.414214, -4.242641], [0, -4.242641]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.002975
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - middle: [0, -2.828427, -135]
  - large 1: [0, -2.828427, 135]
  - small 1: [-2.12132, -2.12132, -45]
  - large 2: [-1.414214, -1.414214, -45]
  - slant: [-0.707107, -0.707107, 45, over]
  - square: [-0.6, 0]
  - small 2: [-0.1, 1.707107, -135]
`;export{n as default};
