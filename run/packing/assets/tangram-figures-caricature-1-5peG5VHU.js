const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-caricature-1
title: Caricature 1
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 184 of Hoffmann's "Puzzles Old and New", 1893, the Caricature Puzzle. The outline
  follows the print, not its exact edges.
order: 20
click: 45
room:
  polygon: [[5.538, -20.823807], [4.538, -19.823807], [4.87142, -19.823807],
    [4.164314, -19.1167], [4.7501, -19.1167], [3.7501, -18.1167], [4.7501, -17.1167],
    [4.7255, -17.1167], [4.7255, -15.7654], [5.7255, -14.7654], [4.7255, -14.7654],
    [4.7255, -15.1167], [2.7255, -17.1167], [2.7501, -17.1167], [2.7501, -19.1167],
    [3.457207, -19.823807], [3.538, -19.823807], [3.538, -20.823807]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.003029
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - square: [3.538, -20.823807]
  - small 1: [4.538, -20.823807]
  - slant: [2.7501, -19.1167, -45]
  - large 1: [2.7501, -19.1167]
  - middle: [4.7501, -17.1167, -180]
  - large 2: [4.7255, -17.1167, 90]
  - small 2: [4.7255, -14.7654, -90]
ways:
  - { square: [3.538, -20.823807], small 1: [4.538, -20.823807],
      slant: [2.7501, -19.1167, -45], middle: [2.7501, -19.1167],
      large 1: [2.7501, -17.1167, -90], large 2: [4.7255, -17.1167, 90],
      small 2: [4.7255, -14.7654, -90] }
`;export{n as default};
