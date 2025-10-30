const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: squares-in-triangle-6
title: Six in a triangle
game: squares-in-triangle
click: 0
task: Fit the six squares into the triangle.
about: >-
  Hiroaki Hosono proved in 2026 that no smaller triangle holds six, and Iota's team obtained
  this solution while developing the game.
order: 6
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.23204879, 0]
      - [0.23204879, 0.23204879]
      - [0, 0.23204879]
    count: 6
goals: [{ in: room }]
solution:
  - square 1: [0.7009603, 0.51795164, 210.00003659]
  - square 2: [0.81699026, 0.31698008, 209.99691066]
  - square 3: [0.31698606, 0.54903469, 239.99984501]
  - square 4: [0.59807953, 0.23204883, 179.99980327]
  - square 5: [0.36602892, 2.3e-7, 89.99973336]
  - square 6: [0.63398079, 0.63396385, 149.99685023]
`;export{n as default};
