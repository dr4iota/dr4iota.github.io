const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-caricature-4
title: Caricature 4
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 188 of Hoffmann's "Puzzles Old and New", 1893, the Caricature Puzzle. The outline
  follows the print, not its exact edges.
order: 23
click: 45
room:
  polygon: [[9.4178, -8.8717], [9.0415, -8.4954], [9.0415, -7.3872], [9.715686, -7.3872],
    [10.422793, -8.094307], [11.1299, -7.3872], [10.455714, -7.3872],
    [9.0415, -5.972986], [9.0415, -5.4954], [9.035, -5.4954], [7.386707, -3.847107],
    [8.093814, -3.14], [7.386707, -2.432893], [6.6796, -3.14], [7.035, -3.4954],
    [7.035, -5.4954], [7.0415, -5.4954], [8.0415, -6.4954], [8.0415, -7.4954],
    [8.4178, -7.8717], [8.4178, -8.8717]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.003219
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [8.4178, -8.8717]
  - slant: [9.0415, -8.4954, 90]
  - small 2: [10.422793, -8.094307, 45]
  - large 1: [9.0415, -5.4954, 180]
  - middle: [10.455714, -7.3872, 135]
  - large 2: [7.035, -5.4954]
  - square: [7.386707, -3.847107, 45]
`;export{n as default};
