const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-4-4
title: 4 large, 4 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 23
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.2070980305, count: 4 }
  small: { disk: 0.1488517094, count: 4 }
goals: [{ in: room }]
solution:
  - large 1: [0.2071191565, 0.5]
  - large 2: [0.7928808435, 0.5]
  - large 3: [0.5, 0.2071191565]
  - large 4: [0.5, 0.7928808435]
  - small 1: [0.8511482906, 0.8511482906]
  - small 2: [0.1488517094, 0.8511482906]
  - small 3: [0.8511482906, 0.1488517094]
  - small 4: [0.1488517094, 0.1488517094]
`;export{e as default};
