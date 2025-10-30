const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-packing-gen.mjs, from the search in
# rust/compute-engine.
id: irregular-packing-1
title: 5 stars
game: irregular-packing
task: Fit all the pieces into the square.
about: >-
  Iota's team made these shapes and obtained this solution in 2026, while developing the game.
order: 10
click: 15
room: { rect: [1.05052, 1.05052] }
loading: everywhere
margin: 0.002
pieces:
  star-1:
    polygon:
      - [0.116641, -0.227001]
      - [0.142798, -0.072146]
      - [0.251934, 0.040785]
      - [0.112741, 0.113514]
      - [0.039063, 0.252207]
      - [-0.07312, 0.142301]
      - [-0.227792, 0.115087]
      - [-0.157932, -0.025567]
      - [-0.179846, -0.181079]
      - [-0.024488, -0.158103]
    count: 5
goals: [{ in: room }]
solution:
  - star-1 1: [0.838241, 0.803517, -45]
  - star-1 2: [0.810554, 0.216527, -60]
  - star-1 3: [0.240574, 0.215619, 150]
  - star-1 4: [0.529273, 0.517185, 120]
  - star-1 5: [0.21878, 0.800772, -150]
`;export{n as default};
