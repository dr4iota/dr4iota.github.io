const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-anchor-1
title: Anchor 1
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 109 of Hoffmann's "Puzzles Old and New", 1893, the Anchor Puzzle. The outline
  follows the print, not its exact edges.
order: 30
click: 45
room:
  polygon: [[4.711193, -2.662293], [5.4183, -3.3694], [5.0037, -3.784], [6.0037, -3.784],
    [6.0037, -2.784], [6.443286, -3.223586], [6.443286, -6.052014], [6.4721, -6.0232],
    [6.50785, -6.05895], [6.50785, -7.05895], [7.50785, -7.05895], [7.4721, -7.0232],
    [7.4721, -5.0232], [7.8575, -4.6378], [7.417914, -4.198214],
    [7.417914, -1.369786], [6.125407, -2.662293], [5.4183, -1.955186],
    [5.397443, -1.976043], [4.397443, -1.976043], [3.397443, -2.976043],
    [4.397443, -2.976043]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.002845
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [6.50785, -7.05895]
  - middle: [7.4721, -7.0232, 90]
  - large 1: [7.8575, -4.6378, 135]
  - large 2: [6.0037, -2.784, -45]
  - small 2: [6.0037, -3.784, 90]
  - square: [5.4183, -3.3694, 45]
  - slant: [3.397443, -2.976043]
`;export{n as default};
