const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-napoleon
title: Napoleon
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After a figure by Henry Ernest Dudeney in his "Amusements in Mathematics", 1917.
order: 12
click: 45
room:
  polygon: [[0, -2], [0.292893, -1.707107], [0.292893, -2.707107], [1.292893, -2.707107],
    [1.292893, -3.707107], [2.292893, -3.707107], [1.707107, -3.12132],
    [1.707107, -0.292893], [2, 0], [1.5, 0], [1.5, 1], [2.5, 1], [1.5, 2], [0.5, 2],
    [-0.5, 1], [0.5, 1], [0.5, 0], [0, 0]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.002854
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [1.292893, -3.707107]
  - large 1: [0.292893, -1.707107, -45]
  - small 2: [0.292893, -2.707107]
  - large 2: [0, 0, -90]
  - square: [0.5, 0]
  - slant: [-0.5, 1]
  - middle: [0.5, 1]
ways:
  - { small 1: [1.292893, -3.707107], large 1: [0.292893, -1.707107, -45],
      small 2: [0.292893, -2.707107], large 2: [0, 0, -90], square: [0.5, 0],
      middle: [-0.5, 1], slant: [0.5, 2, -180, over] }
`;export{n as default};
