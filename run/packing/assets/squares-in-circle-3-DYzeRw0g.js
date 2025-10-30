const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: squares-in-circle-3
title: Three in a circle
game: squares-in-circle
click: 0
task: Fit the three squares into the circle.
about: >-
  Tiago Montanher and others proved in 2018 that no smaller circle holds three, and Iota's team
  obtained this solution while developing the game.
order: 3
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.77611383, 0]
      - [0.77611383, 0.77611383]
      - [0, 0.77611383]
    count: 3
goals: [{ in: room }]
solution:
  - square 1: [0.18841168, 0.60178718, 162.61531461]
  - square 2: [0.69718135, -0.37076503, 72.61531251]
  - square 3: [0.32685098, -0.25482, 162.61531668]
`;export{e as default};
