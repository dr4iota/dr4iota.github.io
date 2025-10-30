const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: triangles-in-triangle-circle-4
title: Four in a circle
game: triangles-in-circle
click: 0
task: Fit the four triangles into the circle.
about: >-
  Erich Friedman found this circle in 1997, the smallest known for four triangles, and Iota's
  team obtained this solution while developing the game.
order: 4
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [1.01978461, 0]
      - [0.50989231, 0.88315938]
    count: 4
goals: [{ in: room }]
solution:
  - triangle 1: [-0.11299328, -0.03989633, 36.60578245]
  - triangle 2: [-0.05703182, -0.52233004, 96.61663864]
  - triangle 3: [0.78119241, 0.6242902, 216.60426322]
  - triangle 4: [0.07982249, -0.99680904, 36.60425875]
`;export{n as default};
