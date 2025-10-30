const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-4-5
title: 4 large, 5 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 21
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.4142135624, count: 4 }
  small: { disk: 0.1715728753, count: 5 }
goals: [{ in: room }]
solution:
  - large 1: [-0.2093771083, 0.5470895512]
  - large 2: [0.5470895512, 0.2093771083]
  - large 3: [-0.5470895512, -0.2093771083]
  - large 4: [0.2093771083, -0.5470895512]
  - small 1: [0, 0]
  - small 2: [0.7564666595, -0.3377124429]
  - small 3: [-0.7564666595, 0.3377124429]
  - small 4: [-0.3377124429, -0.7564666595]
  - small 5: [0.3377124429, 0.7564666595]
`;export{e as default};
