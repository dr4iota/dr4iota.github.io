const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-stork
title: The stork
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After a figure by Henry Ernest Dudeney in his "Amusements in Mathematics", 1917.
order: 13
click: 45
room:
  polygon: [[0, 0], [0.828427, 0], [0.828427, -2], [0.414214, -2.414214],
    [0.828427, -2.828427], [0.828427, -3.828427], [1.828427, -3.828427],
    [1.12132, -3.12132], [1.12132, -1.707107], [3.535534, 0.707107],
    [2.828427, 1.414214], [4.242641, 1.414214], [2.828427, 2.828427],
    [2.12132, 2.12132], [2.12132, 0.707107], [1.414214, 1.414214]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.003328
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [0.828427, -3.828427]
  - small 2: [0.414214, -2.414214, -45]
  - large 1: [0.828427, 0, -90]
  - large 2: [1.414214, 1.414214, -135]
  - square: [2.828427, 0, 45]
  - slant: [2.12132, 0.707107, 45]
  - middle: [4.242641, 1.414214, 135]
`;export{n as default};
