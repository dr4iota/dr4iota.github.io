const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-4-8
title: 4 large, 8 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 33
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.2027338391, count: 4 }
  small: { disk: 0.1089694385, count: 8 }
goals: [{ in: room }]
solution:
  - large 1: [0.7972661609, 0.2027338391]
  - large 2: [0.2027338391, 0.2027338391]
  - large 3: [0.2027338391, 0.7972661609]
  - large 4: [0.7972661609, 0.7972661609]
  - small 1: [0.8910305615, 0.5]
  - small 2: [0.5, 0.8910305615]
  - small 3: [0.3453042787, 0.4940347911]
  - small 4: [0.5, 0.1089694385]
  - small 5: [0.5069355777, 0.6451463522]
  - small 6: [0.1089694385, 0.5]
  - small 7: [0.489553938, 0.3267471352]
  - small 8: [0.6481351687, 0.4789238515]
`;export{n as default};
