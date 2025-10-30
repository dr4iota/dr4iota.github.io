const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-march-hare
title: The March Hare
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After a figure by Henry Ernest Dudeney in his "Amusements in Mathematics", 1917.
order: 10
click: 45
room:
  polygon: [[0, 0], [2, 0], [2, 4], [3, 4], [4, 5], [3, 5], [2.292893, 4.292893],
    [1.585786, 5], [2.085786, 5.5], [2.085786, 6.914214], [1.37868, 6.207107],
    [1.37868, 4.792893], [0.87868, 4.292893], [1.585786, 3.585786], [0, 2], [1, 1]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.003457
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - large 1: [2, 0, 90]
  - middle: [2, 2, 180]
  - large 2: [2, 2, 90]
  - square: [1.585786, 3.585786, 45]
  - small 1: [3, 4, 90]
  - small 2: [3, 5, -90]
  - slant: [1.37868, 4.792893, 45]
ways:
  - { large 1: [2, 0, 90], middle: [2, 2, 180], large 2: [2, 2, 90],
      square: [1.585786, 3.585786, 45], slant: [2, 4], small 1: [2.085786, 5.5, 135],
      small 2: [1.37868, 6.207107, -45] }
  - { middle: [0, 0], large 1: [2, 2, 180], large 2: [2, 2, 90],
      square: [1.585786, 3.585786, 45], small 1: [3, 4, 90], small 2: [3, 5, -90],
      slant: [1.37868, 4.792893, 45] }
  - { middle: [0, 0], large 1: [2, 2, 180], large 2: [2, 2, 90],
      square: [1.585786, 3.585786, 45], slant: [2, 4], small 1: [2.085786, 5.5, 135],
      small 2: [1.37868, 6.207107, -45] }
`;export{n as default};
