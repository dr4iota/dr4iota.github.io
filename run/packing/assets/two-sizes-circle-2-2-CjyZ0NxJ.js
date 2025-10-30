const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-2-2
title: 2 large, 2 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 10
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.5, count: 2 }
  small: { disk: 0.3333333333, count: 2 }
goals: [{ in: room }]
solution:
  - large 1: [-0.4882874742, -0.107588766]
  - large 2: [0.4882874742, 0.107588766]
  - small 1: [0.1434516881, -0.6510499655]
  - small 2: [-0.143451688, 0.6510499656]
`;export{e as default};
