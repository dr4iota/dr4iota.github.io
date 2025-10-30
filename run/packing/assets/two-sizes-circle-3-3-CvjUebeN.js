const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-3-3
title: 3 large, 3 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 12
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.4641016151, count: 3 }
  small: { disk: 0.2239290293, count: 3 }
goals: [{ in: room }]
solution:
  - large 1: [-0.5336853382, -0.0486522214]
  - large 2: [0.3089767288, -0.4378589498]
  - large 3: [0.2247086094, 0.4865111713]
  - small 1: [0.7728838873, 0.0702518782]
  - small 2: [-0.3254428555, -0.7045076975]
  - small 3: [-0.4475607462, 0.633966796]
`;export{e as default};
