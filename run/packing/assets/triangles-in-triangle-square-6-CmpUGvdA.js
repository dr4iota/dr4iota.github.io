const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: triangles-in-triangle-square-6
title: Six in a square
game: triangles-in-square
click: 0
task: Fit the six triangles into the square.
about: >-
  Erich Friedman found this square in 1996, the smallest known for six triangles, and Iota's
  team obtained this solution while developing the game.
order: 6
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.52578267, 0]
      - [0.26289134, 0.45534115]
    count: 6
goals: [{ in: room }]
solution:
  - triangle 1: [0.45534324, 0.52578268, 269.99980819]
  - triangle 2: [0.54465739, 0.47421736, 329.99973941]
  - triangle 3: [0.99999885, 0.73710756, 149.99987343]
  - triangle 4: [0.455341, 0.5257829, 210.0000488]
  - triangle 5: [0.08931597, 0.73710869, 329.99999384]
  - triangle 6: [1e-8, 0.78867418, 270.00006044]
`;export{n as default};
