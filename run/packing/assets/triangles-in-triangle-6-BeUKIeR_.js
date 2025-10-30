const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-triangle-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-triangle-pack.mjs.
id: triangles-in-triangle-6
title: Six in a triangle
game: triangles-in-triangle
click: 0
task: Fit all the triangles into the triangle. Some lie turned.
about: >-
  Maurizio Morandi found this triangle in 2008, the smallest known for six triangles, and Iota's
  team obtained this solution while developing the game.
order: 6
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.33589864, 0]
      - [0.16794932, 0.29089675]
    count: 6
goals: [{ in: room }]
solution:
  - triangle 1: [0.33686772, 0.00003374, 119.74502051]
  - triangle 2: [0.66794592, 0.57512798, 214.43498322]
  - triangle 3: [0.33205069, 0.57512834, 0.00000622]
  - triangle 4: [0.99999967, 3.7e-7, 120.00001158]
  - triangle 5: [0.54198525, 0.31291578, 171.31827394]
  - triangle 6: [0.33205045, 0.05070265, 351.31826491]
`;export{n as default};
