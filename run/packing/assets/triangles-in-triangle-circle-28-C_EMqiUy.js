const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-28
title: Twenty-eight in a circle
game: triangles-in-circle
click: 0
task: Fit the twenty-eight triangles into the circle. They do not all line up.
about: >-
  Thomas Schadt found this circle in 2026, the smallest known for twenty-eight triangles.
order: 28
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/28.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.45702642, 0]
      - [0.22851321, 0.39579649]
    count: 28
goals: [{ in: room }]
solution:
  - triangle 1: [0.18836738, -0.98209863, 24.06707555]
  - triangle 2: [-0.43634333, -0.89978025, 0]
  - triangle 3: [-0.66485654, -0.50398376, 300]
  - triangle 4: [-0.20783012, -0.50398376, 300]
  - triangle 5: [0.29860282, -0.57317642, 0]
  - triangle 6: [-0.75248242, -0.64631101, 58.3808563]
  - triangle 7: [-0.65539844, -0.50398375, 0]
  - triangle 8: [-0.19837201, -0.50398375, 0]
  - triangle 9: [0.0700896, -0.17737993, 300]
  - triangle 10: [0.52711603, -0.17737993, 300]
  - triangle 11: [-0.42688523, -0.10818726, 300]
  - triangle 12: [-0.96972092, -0.24421576, 359.21032251]
  - triangle 13: [0.0700896, -0.17737993, 0]
  - triangle 14: [0.52711603, -0.17737993, 0]
  - triangle 15: [-0.73577453, 0.14839376, 300]
  - triangle 16: [-0.42688523, -0.10818726, 0]
  - triangle 17: [-0.15842361, 0.21841656, 300]
  - triangle 18: [0.29860282, 0.21841656, 300]
  - triangle 19: [-0.97922762, 0.09014322, 13.4560731]
  - triangle 20: [0.52540915, 0.24027844, 354.57541529]
  - triangle 21: [0.08100468, 0.21841656, 0]
  - triangle 22: [-0.48865905, 0.18536826, 19.40259437]
  - triangle 23: [-0.84908918, 0.52824953, 313.4560731]
  - triangle 24: [-0.26601583, 0.51582186, 319.40259437]
  - triangle 25: [0.52540914, 0.24027844, 54.57541529]
  - triangle 26: [-0.24500309, 0.52322269, 25.09170887]
  - triangle 27: [-0.61979633, 0.78476271, 325.09170888]
  - triangle 28: [0.19917643, 0.54232578, 39.83356208]
`;export{n as default};
