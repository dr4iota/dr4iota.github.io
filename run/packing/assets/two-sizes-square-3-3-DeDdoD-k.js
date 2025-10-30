const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-3-3
title: 3 large, 3 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 15
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.2499093617, count: 3 }
  small: { disk: 0.1343262819, count: 3 }
goals: [{ in: room }]
solution:
  - large 1: [0.2499093617, 0.7500906383]
  - large 2: [0.7500893579, 0.7498386371]
  - large 3: [0.7500906382, 0.2499093617]
  - small 1: [0.3242923316, 0.1343262819]
  - small 2: [0.1343262819, 0.3242923316]
  - small 3: [0.3938247317, 0.3938247317]
`;export{e as default};
