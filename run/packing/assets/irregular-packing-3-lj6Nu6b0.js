const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-packing-gen.mjs, from the search in
# rust/compute-engine.
id: irregular-packing-3
title: 4 stars
game: irregular-packing
task: Fit all the pieces into the square.
about: >-
  Iota's team made these shapes and obtained this solution in 2026, while developing the game.
order: 12
click: 15
room: { rect: [1.05423, 1.05423] }
loading: everywhere
margin: 0.002
pieces:
  star-1:
    polygon:
      - [0.198488, -0.233726]
      - [0.16174, -0.039311]
      - [0.283623, 0.116548]
      - [0.087367, 0.141676]
      - [-0.0232, 0.305757]
      - [-0.107744, 0.126872]
      - [-0.297961, 0.072419]
      - [-0.153957, -0.063265]
      - [-0.16095, -0.260999]
      - [0.012593, -0.165972]
    count: 4
goals: [{ in: room }]
solution:
  - star-1 1: [0.762888, 0.745618, -75]
  - star-1 2: [0.29722, 0.308801, 30]
  - star-1 3: [0.291772, 0.790656, 105]
  - star-1 4: [0.754581, 0.263888, -150]
`;export{n as default};
