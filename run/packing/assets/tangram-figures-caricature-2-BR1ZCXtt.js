const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-caricature-2
title: Caricature 2
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 185 of Hoffmann's "Puzzles Old and New", 1893, the Caricature Puzzle. The outline
  follows the print, not its exact edges.
order: 21
click: 45
room:
  polygon: [[7.213736, -20.575964], [6.86613, -20.228357], [8.280343, -20.228357],
    [8.3536, -20.301614], [8.3536, -18.8874], [8.3372, -18.8874], [8.3372, -18.8857],
    [9.3372, -18.8857], [9.3372, -17.8857], [9.931443, -17.291457],
    [10.63855, -17.998564], [11.345657, -17.291457], [10.63855, -16.58435],
    [10.3372, -16.8857], [8.3372, -16.8857], [8.3372, -16.8874], [6.3372, -18.8874],
    [6.939386, -18.8874], [7.573236, -19.52125], [6.159023, -19.52125],
    [6.213736, -19.575964], [6.213736, -20.575964]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.002593
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [6.213736, -20.575964]
  - middle: [6.939386, -18.8874, -45]
  - slant: [6.159023, -19.52125, -45]
  - large 1: [8.3372, -18.8874, 90]
  - small 2: [9.3372, -18.8857, 90]
  - large 2: [8.3372, -16.8857, -90]
  - square: [10.63855, -17.998564, 45]
`;export{n as default};
