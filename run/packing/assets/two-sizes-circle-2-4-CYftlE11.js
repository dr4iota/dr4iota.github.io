const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-2-4
title: 2 large, 4 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 11
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.5, count: 2 }
  small: { disk: 0.25, count: 4 }
goals: [{ in: room }]
solution:
  - large 1: [-0.0767683746, 0.4940714692]
  - large 2: [0.0767683746, -0.4940714692]
  - small 1: [-0.6603383852, -0.3556026111]
  - small 2: [0.7371067598, -0.1384688581]
  - small 3: [0.6603383852, 0.3556026111]
  - small 4: [-0.7371067598, 0.1384688581]
`;export{e as default};
