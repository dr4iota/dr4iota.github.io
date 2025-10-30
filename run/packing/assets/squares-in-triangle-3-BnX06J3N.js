const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: squares-in-triangle-3
title: Three in a triangle
game: squares-in-triangle
click: 0
task: Fit the three squares into the triangle.
about: >-
  Hiroaki Hosono proved in 2026 that no smaller triangle holds three, and Iota's team obtained
  this solution while developing the game.
order: 3
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.30940098, 0]
      - [0.30940098, 0.30940098]
      - [0, 0.30940098]
    count: 3
goals: [{ in: room }]
solution:
  - square 1: [0.5239324, 0.28867514, 60.00003038]
  - square 2: [0.48803388, 1.4e-7, 90.00001516]
  - square 3: [0.75598286, 0.4226497, 210.0000354]
`;export{n as default};
