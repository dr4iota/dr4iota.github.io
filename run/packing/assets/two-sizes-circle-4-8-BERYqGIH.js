const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-circle-4-8
title: 4 large, 8 small, in a circle
game: two-sizes
task: Fit the large and small disks into the circle.
about: >-
  Iota's team obtained this solution in 2026 while developing the game, with the same total area
  as the best one in Erich Friedman's Math Magic (October 2005).
order: 30
# Totals agree with https://erich-friedman.github.io/mathmagic/1005.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.4141831291, count: 4 }
  small: { disk: 0.1239235922, count: 8 }
goals: [{ in: room }]
solution:
  - large 1: [0.5245025124, 0.2609186095]
  - large 2: [-0.5244707549, -0.2609824347]
  - large 3: [-0.2608691864, 0.5243231559]
  - large 4: [0.2610501581, -0.5244370517]
  - small 1: [-0.158282793, -0.8616591146]
  - small 2: [0.3933612659, 0.7828006047]
  - small 3: [0.1583876487, 0.8616398465]
  - small 4: [-0.8616386685, 0.1583940567]
  - small 5: [0.8331915473, -0.216504792]
  - small 6: [-0.004613833, -0.0558084874]
  - small 7: [-0.7827976793, 0.3933670876]
  - small 8: [-0.3932660026, -0.7828484678]
`;export{e as default};
