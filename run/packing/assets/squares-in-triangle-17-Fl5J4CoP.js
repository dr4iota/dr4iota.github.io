const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-triangle-17
title: Seventeen in a triangle
game: squares-in-triangle
click: 0
task: Fit the seventeen squares into the triangle. Some line up with no side.
about: >-
  David W. Cantrell found this triangle in 2002, the smallest known for seventeen squares.
order: 17
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squintri/17.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.13696338, 0]
      - [0.13696338, 0.13696338]
      - [0, 0.13696338]
    count: 17
goals: [{ in: room }]
solution:
  - square 1: [0.23610722, 0, 0]
  - square 2: [0.37307061, 0, 0]
  - square 3: [0.510034, 0, 0]
  - square 4: [0.64699738, 0, 0]
  - square 5: [0.78396077, 0, 0]
  - square 6: [0.04084339, 0.07038232, 329.74731187]
  - square 7: [0.43095815, 0.13696339, 0]
  - square 8: [0.70488492, 0.13696339, 0]
  - square 9: [0.22108333, 0.12389433, 41.01952973]
  - square 10: [0.56792153, 0.19938137, 0]
  - square 11: [0.27252637, 0.27344166, 330]
  - square 12: [0.58966095, 0.33644774, 359.94882603]
  - square 13: [0.43894852, 0.34293194, 1.47401416]
  - square 14: [0.25516548, 0.44161667, 330]
  - square 15: [0.47113281, 0.54183392, 330]
  - square 16: [0.32361355, 0.56024985, 330]
  - square 17: [0.39198039, 0.67892994, 330]
`;export{n as default};
