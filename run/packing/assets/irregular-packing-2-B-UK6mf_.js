const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-packing-gen.mjs, from the search in
# rust/compute-engine.
id: irregular-packing-2
title: 5 stars II
game: irregular-packing
task: Fit all the pieces into the square.
about: >-
  Iota's team made these shapes and obtained this solution in 2026, while developing the game.
order: 11
click: 15
room: { rect: [1.051349, 1.051349] }
loading: everywhere
margin: 0.002
pieces:
  star-1:
    polygon:
      - [-0.177358, 0.185249]
      - [-0.15667, 0.028321]
      - [-0.230989, -0.111433]
      - [-0.075349, -0.14025]
      - [0.034599, -0.254118]
      - [0.110102, -0.115]
      - [0.252373, -0.045621]
      - [0.143395, 0.069176]
      - [0.121376, 0.225923]
      - [-0.021479, 0.157754]
    count: 5
goals: [{ in: room }]
solution:
  - star-1 1: [0.527842, 0.519369, 60]
  - star-1 2: [0.240892, 0.220749, -120]
  - star-1 3: [0.837337, 0.807969, 120]
  - star-1 4: [0.221476, 0.799151, 15]
  - star-1 5: [0.800213, 0.220182, -120]
`;export{n as default};
