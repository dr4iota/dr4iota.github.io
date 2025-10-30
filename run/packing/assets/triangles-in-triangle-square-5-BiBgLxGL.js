const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: triangles-in-triangle-square-5
title: Five in a square
game: triangles-in-square
click: 0
task: Fit the five triangles into the square.
about: >-
  Erich Friedman found this square in 1996, the smallest known for five triangles, and Iota's
  team obtained this solution while developing the game.
order: 5
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.55457761, 0]
      - [0.27728881, 0.4802783]
    count: 5
goals: [{ in: room }]
solution:
  - triangle 1: [0.55457764, 0.48027832, 239.99999967]
  - triangle 2: [0.27718872, 0.00005782, 59.98805859]
  - triangle 3: [0.24253337, 0.9791267, 244.06644462]
  - triangle 4: [0.55318264, 0.51972118, 59.99989402]
  - triangle 5: [0.99999998, 0.77769118, 209.99998932]
`;export{n as default};
