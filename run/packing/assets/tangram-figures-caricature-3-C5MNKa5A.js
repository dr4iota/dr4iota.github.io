const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-tangram-gen.mjs.
id: tangram-figures-caricature-3
title: Caricature 3
game: tangram-figures
task: Fill the figure with all seven pieces.
about: >-
  After Fig. 186 of Hoffmann's "Puzzles Old and New", 1893, the Caricature Puzzle. The outline
  follows the print, not its exact edges.
order: 22
click: 45
room:
  polygon: [[13.321773, -16.3796], [13.321773, -16.4205], [12.321773, -16.4205],
    [13.321773, -17.4205], [13.321773, -19.208027], [13.731493, -18.798307],
    [13.731493, -20.21252], [13.113757, -20.830257], [14.113757, -20.830257],
    [14.113757, -19.830257], [14.4386, -19.505414], [14.4386, -18.0912],
    [14.735986, -17.793814], [14.7334, -17.791227], [14.7334, -14.9628],
    [15.031057, -14.665143], [14.32395, -13.958036], [13.616843, -14.665143],
    [14.32395, -15.37225], [13.319186, -16.377014], [11.907559, -14.965386],
    [11.907559, -16.3796]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.003436
pieces:
  large: { polygon: [[0, 0], [2, 0], [0, 2]], count: 2 }
  middle: { polygon: [[0, 0], [2, 0], [1, 1]] }
  small: { polygon: [[0, 0], [1, 0], [0, 1]], count: 2 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
  slant: { polygon: [[0, 0], [1, 0], [2, 1], [1, 1]], flip: true }
goals: [{ in: room }]
solution:
  - small 1: [14.113757, -20.830257, 90]
  - slant: [13.731493, -20.21252, 45]
  - large 1: [14.735986, -17.793814, 135]
  - large 2: [13.319186, -16.377014, -45]
  - small 2: [13.321773, -16.4205, 180]
  - middle: [13.321773, -16.3796, 135]
  - square: [14.32395, -15.37225, 45]
`;export{n as default};
