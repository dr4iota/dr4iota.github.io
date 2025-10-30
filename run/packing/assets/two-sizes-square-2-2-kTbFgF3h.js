const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-2-2
title: 2 large, 2 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 13
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.2928830163, count: 2 }
  small: { disk: 0.210509668, count: 2 }
goals: [{ in: room }]
solution:
  - large 1: [0.2928830163, 0.7071169837]
  - large 2: [0.7071169837, 0.2928830163]
  - small 1: [0.210509668, 0.210509668]
  - small 2: [0.789490332, 0.789490332]
`;export{e as default};
