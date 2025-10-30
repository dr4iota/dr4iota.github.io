const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: triangles-in-triangle-square-4
title: Four in a square
game: triangles-in-square
click: 0
task: Fit the four triangles into the square.
about: >-
  Erich Friedman found this square in 1996, the smallest known for four triangles, and Iota's
  team obtained this solution while developing the game.
order: 4
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.6339718, 0]
      - [0.3169859, 0.54903568]
    count: 4
goals: [{ in: room }]
solution:
  - triangle 1: [0.99999453, 1, 180.00000451]
  - triangle 2: [0.99999995, 0.00000745, 89.99999673]
  - triangle 3: [0.31699693, 0.54904235, 239.9988513]
  - triangle 4: [8e-8, 0.99999804, 269.99999681]
`;export{n as default};
