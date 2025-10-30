const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-7
title: Seven in a circle
game: triangles-in-circle
click: 0
task: Fit the seven triangles into the circle. They do not all line up.
about: >-
  Erich Friedman found this circle in 1997, the smallest known for seven triangles.
order: 7
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/7.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.86776747, 0]
      - [0.43388374, 0.75150867]
    count: 7
goals: [{ in: room }]
solution:
  - triangle 1: [-0.68017273, -0.73305187, 342.85714286]
  - triangle 2: [0.14904227, -0.98883082, 34.28571429]
  - triangle 3: [-0.68017274, -0.73305187, 51.42857143]
  - triangle 4: [0.14904227, -0.01116917, 325.71428571]
  - triangle 5: [-0.99720379, 0.0747301, 0]
  - triangle 6: [0.10165875, 0.10956207, 17.14285714]
  - triangle 7: [-0.56332005, 0.82623877, 308.57142857]
`;export{n as default};
