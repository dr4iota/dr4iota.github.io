const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: squares-in-circle-6
title: Six in a circle
game: squares-in-circle
click: 0
task: Fit the six squares into the circle.
about: >-
  The-Anh Vu-Le proved in 2026 that no smaller circle holds six, and Iota's team obtained this
  solution while developing the game.
order: 6
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.59222253, 0]
      - [0.59222253, 0.59222253]
      - [0, 0.59222253]
    count: 6
goals: [{ in: room }]
solution:
  - square 1: [-0.31303855, 0.15252193, 289.0297202]
  - square 2: [-0.24815425, -0.03564782, 199.03204127]
  - square 3: [-0.11991763, -0.40732798, 289.0254337]
  - square 4: [0.4399192, -0.2142393, 19.0297249]
  - square 5: [-0.45594174, -0.10732475, 64.03476917]
  - square 6: [0.24175937, 0.9703348, 199.02956602]
`;export{n as default};
