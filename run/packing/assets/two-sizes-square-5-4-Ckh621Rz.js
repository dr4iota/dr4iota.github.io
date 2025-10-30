const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-5-4
title: 5 large, 4 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 24
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.2071067812, count: 5 }
  small: { disk: 0.1035533906, count: 4 }
goals: [{ in: room }]
solution:
  - large 1: [0.7928932188, 0.2071067812]
  - large 2: [0.7928932188, 0.7928932188]
  - large 3: [0.2071067812, 0.2071067812]
  - large 4: [0.2071067812, 0.7928932188]
  - large 5: [0.5, 0.5]
  - small 1: [0.1035533906, 0.5]
  - small 2: [0.5, 0.1035533906]
  - small 3: [0.5, 0.8964466094]
  - small 4: [0.8964466094, 0.5]
`;export{e as default};
