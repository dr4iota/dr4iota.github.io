const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-7-6
title: 7 large, 6 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 34
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.1714200822, count: 7 }
  small: { disk: 0.0867814166, count: 6 }
goals: [{ in: room }]
solution:
  - large 1: [0.8285799178, 0.8285799178]
  - large 2: [0.3407098111, 0.8285799178]
  - large 3: [0.2085266254, 0.5122462589]
  - large 4: [0.8285799178, 0.3407098111]
  - large 5: [0.5499363377, 0.5497482564]
  - large 6: [0.5122462589, 0.2085266254]
  - large 7: [0.1714200822, 0.1714200822]
  - small 1: [0.9132185834, 0.0967747577]
  - small 2: [0.0867814166, 0.7399436856]
  - small 3: [0.0967747577, 0.9132185834]
  - small 4: [0.5846448644, 0.9132185834]
  - small 5: [0.9132185834, 0.5846448644]
  - small 6: [0.7399436856, 0.0867814166]
`;export{n as default};
