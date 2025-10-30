const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-4-2
title: 4 large, 2 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 14
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.2285698477, count: 4 }
  small: { disk: 0.1114278008, count: 2 }
goals: [{ in: room }]
solution:
  - large 1: [0.2285698477, 0.3161814904]
  - large 2: [0.7298927355, 0.7714301523]
  - large 3: [0.2701072645, 0.7714301523]
  - large 4: [0.7714301523, 0.3161814904]
  - small 1: [0.5, 0.52093518]
  - small 2: [0.5, 0.1114278008]
`;export{e as default};
