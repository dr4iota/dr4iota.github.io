const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-triangle-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-triangle-pack.mjs.
id: triangles-in-triangle-5
title: Five in a triangle
game: triangles-in-triangle
click: 0
task: Fit all the triangles into the triangle. Some lie turned.
about: >-
  Erich Friedman proved in 1997 that no smaller triangle holds five, and Iota's team obtained
  this solution while developing the game.
order: 5
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.36602491, 0]
      - [0.18301246, 0.31698687]
    count: 5
goals: [{ in: room }]
solution:
  - triangle 1: [0.50008513, 0.50014682, 269.97342013]
  - triangle 2: [0.68314956, 0.52853497, 118.61654284]
  - triangle 3: [0.63397476, 1.3e-7, 360.00000192]
  - triangle 4: [0.36602564, 5.9e-7, 120.00006294]
  - triangle 5: [0.18301304, 0.31698751, 329.97342013]
`;export{n as default};
