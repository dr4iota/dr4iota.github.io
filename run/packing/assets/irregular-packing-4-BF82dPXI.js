const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-packing-gen.mjs, from the search in
# rust/compute-engine.
id: irregular-packing-4
title: 2 stars, 4 odd shapes
game: irregular-packing
task: Fit all the pieces into the square.
about: >-
  Iota's team made these shapes and obtained this solution in 2026, while developing the game.
order: 13
click: 15
room: { rect: [0.959138, 0.959138] }
loading: everywhere
margin: 0.002
pieces:
  star-1:
    polygon:
      - [-0.191782, -0.228957]
      - [-0.011062, -0.160167]
      - [0.158487, -0.253147]
      - [0.14891, -0.060015]
      - [0.289733, 0.072503]
      - [0.103093, 0.123076]
      - [0.020578, 0.297957]
      - [-0.085195, 0.13608]
      - [-0.277015, 0.111644]
      - [-0.155746, -0.038974]
    count: 2
  shape-1:
    polygon:
      - [0.19421, -0.022756]
      - [0.101212, 0.108819]
      - [0.026118, 0.138578]
      - [-0.106814, 0.159123]
      - [-0.147759, 0.076223]
      - [-0.166528, -0.033577]
      - [-0.091346, -0.152192]
      - [0.031868, -0.124019]
      - [0.155741, -0.112398]
    count: 4
goals: [{ in: room }]
solution:
  - star-1 1: [0.612401, 0.709388, -30]
  - star-1 2: [0.348403, 0.255775, 75]
  - shape-1 1: [0.80826, 0.434744, 75]
  - shape-1 2: [0.150679, 0.555931, 135]
  - shape-1 3: [0.275345, 0.808224, 165]
  - shape-1 4: [0.693882, 0.15088, -15]
`;export{n as default};
