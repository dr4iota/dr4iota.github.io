const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-packing-gen.mjs, from the search in
# rust/compute-engine.
id: irregular-packing-5
title: 4 stars, 4 odd shapes
game: irregular-packing
task: Fit all the pieces into the square.
about: >-
  Iota's team made these shapes and obtained this solution in 2026, while developing the game.
order: 14
click: 15
room: { rect: [0.979686, 0.979686] }
loading: everywhere
margin: 0.002
pieces:
  star-1:
    polygon:
      - [0.039467, 0.223042]
      - [-0.045304, 0.124705]
      - [-0.173427, 0.1457]
      - [-0.130649, 0.023118]
      - [-0.212893, -0.077342]
      - [-0.085345, -0.101587]
      - [-0.039467, -0.223042]
      - [0.045304, -0.124705]
      - [0.173427, -0.1457]
      - [0.130649, -0.023118]
      - [0.212893, 0.077342]
      - [0.085345, 0.101587]
    count: 4
  shape-1:
    polygon:
      - [0.149128, 0.023482]
      - [0.110982, 0.077106]
      - [-0.015004, 0.148316]
      - [-0.085691, 0.146764]
      - [-0.111975, 0.051558]
      - [-0.139758, -0.036516]
      - [-0.082088, -0.122046]
      - [-0.006577, -0.145044]
      - [0.118069, -0.091813]
    count: 4
goals: [{ in: room }]
solution:
  - star-1 1: [0.682462, 0.751788, -165]
  - star-1 2: [0.233228, 0.772385, 45]
  - star-1 3: [0.453481, 0.473172, -45]
  - star-1 4: [0.726005, 0.232714, 75]
  - shape-1 1: [0.85477, 0.513745, -60]
  - shape-1 2: [0.392965, 0.127683, 105]
  - shape-1 3: [0.144543, 0.166276, -75]
  - shape-1 4: [0.127712, 0.43746, 15]
`;export{n as default};
