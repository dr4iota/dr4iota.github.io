const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-7-6
title: 7 large, 6 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 31
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.3333333333, count: 7 }
  small: { disk: 0.1181333333, count: 6 }
goals: [{ in: room }]
solution:
  - large 1: [0.375548516, 0.5508246151]
  - large 2: [0.2892538517, -0.6006468627]
  - large 3: [-0.6648023677, 0.0498222477]
  - large 4: [-0.375548516, -0.5508246151]
  - large 5: [-0.2892538517, 0.6006468627]
  - large 6: [0, 0]
  - large 7: [0.6648023677, -0.0498222477]
  - small 1: [-0.0659042544, -0.8793965307]
  - small 2: [0.7945481634, 0.3825990511]
  - small 3: [0.0659026604, 0.8793692838]
  - small 4: [-0.7945231692, -0.3826509217]
  - small 5: [-0.7286470195, 0.4967517864]
  - small 6: [0.7286187744, -0.4967893433]
`;export{e as default};
