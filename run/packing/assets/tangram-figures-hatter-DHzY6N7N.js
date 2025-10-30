const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-hatter
title: The Hatter
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After a figure by Henry Ernest Dudeney in his "Amusements in Mathematics", 1917.
order: 11
click: 45
room:
  polygon: [[-1, -3.414214], [-0.792893, -3.414214], [-0.792893, -4.414214],
    [0.207107, -4.414214], [0.207107, -3.414214], [0.414214, -3.414214],
    [1.12132, -2.707107], [1.707107, -2.707107], [0.707107, -1.707107],
    [1, -1.414214], [1.414214, -1.414214], [1, -1], [1, 0], [-1, 0], [-1, -1],
    [-1.414214, -1.414214], [-1, -1.414214]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.002207
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - square: [-0.792893, -4.414214]
  - slant: [1.12132, -2.707107, 45, over]
  - large 1: [-1, -1.414214, -90]
  - middle: [-0.292893, -2.707107]
  - large 2: [0, 0, -135]
  - small 1: [-1, 0, -90]
  - small 2: [1, 0, 180]
`;export{n as default};
