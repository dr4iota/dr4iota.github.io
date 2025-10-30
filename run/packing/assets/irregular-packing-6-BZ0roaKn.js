const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-packing-gen.mjs, from the search in
# rust/compute-engine.
id: irregular-packing-6
title: 3 stars, 4 odd shapes
game: irregular-packing
task: Fit all the pieces into the square.
about: >-
  Iota's team made these shapes and obtained this solution in 2026, while developing the game.
order: 15
click: 15
room: { rect: [0.985519, 0.985519] }
loading: everywhere
margin: 0.002
pieces:
  star-1:
    polygon:
      - [-0.263305, 0.108087]
      - [-0.171145, -0.023084]
      - [-0.225259, -0.173985]
      - [-0.065581, -0.159758]
      - [0.038046, -0.282072]
      - [0.105564, -0.136673]
      - [0.263305, -0.108087]
      - [0.171145, 0.023084]
      - [0.225259, 0.173985]
      - [0.065581, 0.159758]
      - [-0.038046, 0.282072]
      - [-0.105564, 0.136673]
    count: 3
  shape-1:
    polygon:
      - [0.100676, 0.021374]
      - [0.073046, 0.087334]
      - [0.012584, 0.109262]
      - [-0.067561, 0.127137]
      - [-0.09629, 0.026295]
      - [-0.123228, -0.009176]
      - [-0.049142, -0.096012]
      - [0.020922, -0.127465]
      - [0.104049, -0.075053]
    count: 4
goals: [{ in: room }]
solution:
  - star-1 1: [0.26531, 0.474659, 180]
  - star-1 2: [0.701211, 0.264617, 135]
  - star-1 3: [0.656601, 0.720903, -105]
  - shape-1 1: [0.12165, 0.144882, -75]
  - shape-1 2: [0.107465, 0.789471, 165]
  - shape-1 3: [0.320027, 0.853181, 150]
  - shape-1 4: [0.423267, 0.13009, -30]
`;export{n as default};
