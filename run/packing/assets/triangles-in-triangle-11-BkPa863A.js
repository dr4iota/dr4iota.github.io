const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-11
title: Eleven in a triangle
game: triangles-in-triangle
click: 0
task: Fit the eleven triangles into the triangle. They do not all line up.
about: >-
  Erich Friedman found this triangle in 1997, the smallest known for eleven triangles.
order: 11
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triintri/11.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.2686027, 0]
      - [0.13430135, 0.23261676]
    count: 11
goals: [{ in: room }]
solution:
  - triangle 1: [0.4627946, 0, 0]
  - triangle 2: [0.7313973, 0, 0]
  - triangle 3: [0.00653432, 0.00842918, 358.8541226]
  - triangle 4: [0.16424662, 0.21253343, 307.69698324]
  - triangle 5: [0.59709595, 0.23261676, 300]
  - triangle 6: [0.3840488, 0.32884181, 300]
  - triangle 7: [0.16424662, 0.21253343, 7.69698324]
  - triangle 8: [0.59709595, 0.23261676, 0]
  - triangle 9: [0.26618266, 0.46104189, 330.51622746]
  - triangle 10: [0.5, 0.32884181, 30.51622746]
  - triangle 11: [0.37872981, 0.60202591, 0]
`;export{n as default};
