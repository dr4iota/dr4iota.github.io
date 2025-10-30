const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-4-4
title: 4 large, 4 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 20
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.4142135624, count: 4 }
  small: { disk: 0.1715728753, count: 4 }
goals: [{ in: room }]
solution:
  - large 1: [0.5530833858, 0.1929883904]
  - large 2: [0.1929883904, -0.5530833858]
  - large 3: [-0.5530833858, -0.1929883904]
  - large 4: [-0.1929883904, 0.5530833858]
  - small 1: [-0.7460717763, 0.3600949954]
  - small 2: [0.7460717763, -0.3600949954]
  - small 3: [0, 0]
  - small 4: [0.3600949954, 0.7460717763]
`;export{e as default};
