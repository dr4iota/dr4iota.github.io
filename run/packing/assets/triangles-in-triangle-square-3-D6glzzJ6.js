const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: triangles-in-triangle-square-3
title: Three in a square
game: triangles-in-square
click: 0
task: Fit the three triangles into the square.
about: >-
  Omer Zalman published a proof in 2026, not yet reviewed, that no smaller square holds three,
  and Iota's team obtained this solution while developing the game.
order: 3
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.67640743, 0]
      - [0.33820371, 0.58578602]
    count: 3
goals: [{ in: room }]
solution:
  - triangle 1: [0.99999996, 0.92399059, 209.99999711]
  - triangle 2: [0.7524192, 0.00000199, 120.0001666]
  - triangle 3: [6e-8, 0.99999999, 284.97599714]
`;export{e as default};
