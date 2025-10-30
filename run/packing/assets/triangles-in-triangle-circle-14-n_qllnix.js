const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-14
title: Fourteen in a circle
game: triangles-in-circle
click: 0
task: Fit the fourteen triangles into the circle. They do not all line up.
about: >-
  Jake Loyd found this circle in 2026, the smallest known for fourteen triangles.
order: 14
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/14.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.6232511, 0]
      - [0.31162555, 0.53975129]
    count: 14
goals: [{ in: room }]
solution:
  - triangle 1: [-0.31162555, -0.95020498, 0]
  - triangle 2: [0, -0.4104537, 300]
  - triangle 3: [-0.7934897, -0.60858367, 349.32994239]
  - triangle 4: [-0.79348971, -0.60858367, 49.32994239]
  - triangle 5: [0.38731564, -0.13586328, 310.67005761]
  - triangle 6: [-0.12087188, -0.41045369, 0]
  - triangle 7: [-0.48645189, 0.03584574, 300]
  - triangle 8: [0.38341164, -0.11276478, 8.51635813]
  - triangle 9: [-0.99979054, -0.02046642, 13.01550005]
  - triangle 10: [-0.00471054, 0.37488583, 308.51635813]
  - triangle 11: [-0.4254514, 0.03584574, 8.62359689]
  - triangle 12: [-0.8177308, 0.57560085, 313.01550005]
  - triangle 13: [0.04422133, 0.38221303, 8.51635813]
  - triangle 14: [-0.35025092, 0.93665591, 302.34544243]
`;export{n as default};
