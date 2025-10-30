const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-6-2
title: 6 large, 2 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 22
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.1864755688, count: 6 }
  small: { disk: 0.1293674259, count: 2 }
goals: [{ in: room }]
solution:
  - large 1: [0.1864755688, 0.8135244312]
  - large 2: [0.5405282824, 0.5577877425]
  - large 3: [0.8135244312, 0.3036900177]
  - large 4: [0.1864755688, 0.4405732936]
  - large 5: [0.812424417, 0.8130658569]
  - large 6: [0.4594717176, 0.1864755688]
  - small 1: [0.4971127483, 0.8706325741]
  - small 2: [0.1315891724, 0.1293727878]
`;export{e as default};
