const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-triangle-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-triangle-pack.mjs.
id: triangles-in-triangle-10
title: Ten in a triangle
game: triangles-in-triangle
click: 0
task: Fit all the triangles into the triangle. Some lie turned.
about: >-
  Erich Friedman found this triangle in 1997, the smallest known for ten triangles, and Iota's
  team obtained this solution while developing the game.
order: 10
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.28571399, 0]
      - [0.14285699, 0.24743557]
    count: 10
goals: [{ in: room }]
solution:
  - triangle 1: [0.5, 0.86602524, 240]
  - triangle 2: [0.71428585, 1e-7, 359.99999855]
  - triangle 3: [0.5, 0.61858942, 239.9999972]
  - triangle 4: [0.57142871, 0.24743593, -4e-7]
  - triangle 5: [0.71428554, 9e-8, 119.99999516]
  - triangle 6: [0.42857128, 0.24743592, 119.999999]
  - triangle 7: [0.64285699, 0.37115367, 179.99999717]
  - triangle 8: [1.6e-7, 1e-7, 2e-7]
  - triangle 9: [0.57142871, 0.24743576, 299.99999759]
  - triangle 10: [0.42857129, 0.24743575, 180.00000013]
`;export{n as default};
