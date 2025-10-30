const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-anchor-2
title: Anchor 2
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 112 of Hoffmann's "Puzzles Old and New", 1893, the Anchor Puzzle. The outline
  follows the print, not its exact edges.
order: 31
click: 45
room:
  polygon: [[12.3366, -8.8176], [7.508173, -8.8176], [7.508173, -8.7572], [6.508173, -8.7572],
    [7.508173, -9.7572], [7.508173, -9.8176], [8.508173, -9.8176],
    [8.093959, -10.231814], [9.1876, -10.231814], [8.1876, -11.231814],
    [9.1876, -11.231814], [9.480493, -10.93892], [10.1876, -11.646027],
    [10.894707, -10.93892], [10.1876, -10.231814], [10.922386, -10.231814]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.002914
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - square: [10.1876, -11.646027, 45]
  - slant: [8.1876, -11.231814]
  - large 1: [9.508173, -8.8176, -135]
  - large 2: [10.922386, -10.231814, 45]
  - small 1: [7.508173, -9.8176]
  - middle: [9.508173, -8.8176, -180]
  - small 2: [7.508173, -8.7572, 180]
`;export{n as default};
