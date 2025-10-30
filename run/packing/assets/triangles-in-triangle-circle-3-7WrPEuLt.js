const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: triangles-in-triangle-circle-3
title: Three in a circle
game: triangles-in-circle
click: 0
task: Fit the three triangles into the circle.
about: >-
  Erich Friedman found this circle in 1997, the smallest known for three triangles, and Iota's
  team obtained this solution while developing the game.
order: 3
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [1.04875283, 0]
      - [0.52437642, 0.9082466]
    count: 3
goals: [{ in: room }]
solution:
  - triangle 1: [0.73727885, -0.67558819, 107.41680777]
  - triangle 2: [-0.60624877, -0.79527499, 47.41691476]
  - triangle 3: [0.10340051, -0.02308191, 107.41524157]
`;export{n as default};
