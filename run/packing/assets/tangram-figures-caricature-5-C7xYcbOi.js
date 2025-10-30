const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-caricature-5
title: Caricature 5
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 189 of Hoffmann's "Puzzles Old and New", 1893, the Caricature Puzzle. The outline
  follows the print, not its exact edges.
order: 24
click: 45
room:
  polygon: [[12.150893, -8.520207], [12.858, -7.8131], [13.019164, -7.8131],
    [13.019164, -7.819464], [12.60495, -8.233677], [14.019164, -8.233677],
    [14.019164, -5.819464], [14.763614, -5.075014], [13.3494, -3.6608],
    [13.3494, -3.6854], [11.3494, -3.6854], [11.07175, -3.40775],
    [10.364643, -4.114857], [11.07175, -4.821964], [11.778857, -4.114857],
    [13.3494, -5.6854], [13.3494, -6.489227], [13.019164, -6.819464],
    [13.019164, -6.8131], [12.019164, -7.8131], [11.443786, -7.8131]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.002556
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [12.150893, -8.520207, 45]
  - middle: [14.019164, -6.819464, -135]
  - slant: [14.019164, -5.819464, 90, over]
  - small 2: [13.019164, -7.8131, 90]
  - large 1: [14.763614, -5.075014, 135]
  - large 2: [13.3494, -3.6854, 180]
  - square: [11.07175, -4.821964, 45]
`;export{n as default};
