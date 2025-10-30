const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-triangle-7
title: Seven in a triangle
game: half-circles
click: 0
task: Fit the seven half circles into the triangle.
about: >-
  Lam Yik Kit found this triangle in 2026 with the help of an AI, the smallest known for seven
  half circles.
order: 307
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirintri/7.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.18362565, 0, 1]
      - [-0.18362565, 0]
    count: 7
goals: [{ in: room }]
solution:
  - half 1: [0.41610847, 0, 0]
  - half 2: [0.78796735, 0, 0]
  - half 3: [0.28796735, 0.13152277, 44.25386831]
  - half 4: [0.60601632, 0.31514843, 338.59799263]
  - half 5: [0.60203791, 0.31670771, 158.59799263]
  - half 6: [0.28796735, 0.49877408, 240]
  - half 7: [0.60601632, 0.68239974, 120]
`;export{n as default};
