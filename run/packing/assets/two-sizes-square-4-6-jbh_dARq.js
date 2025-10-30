const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-two-size-gen.mjs.
id: two-sizes-square-4-6
title: 4 large, 6 small, in a square
game: two-sizes
task: Fit the large and small disks into the square.
about: >-
  Iota's team obtained this solution in 2026 while developing the game.
order: 32
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  large: { disk: 0.1824573796, count: 4 }
  small: { disk: 0.1368430347, count: 6 }
goals: [{ in: room }]
solution:
  - large 1: [0.5472159733, 0.8169612498]
  - large 2: [0.1824573796, 0.8062865252]
  - large 3: [0.4527840267, 0.1830387503]
  - large 4: [0.8175426204, 0.1937134749]
  - small 1: [0.8631569653, 0.5894708959]
  - small 2: [0.6274981205, 0.4502984366]
  - small 3: [0.1368430347, 0.4105291041]
  - small 4: [0.3725018795, 0.5497015634]
  - small 5: [0.1368430347, 0.1368430347]
  - small 6: [0.8631569653, 0.8631569653]
`;export{n as default};
