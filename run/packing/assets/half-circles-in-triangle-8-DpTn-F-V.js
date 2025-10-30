const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-triangle-8
title: Eight in a triangle
game: half-circles
click: 0
task: Fit the eight half circles into the triangle.
about: >-
  Lam Yik Kit found this triangle in 2026 with the help of an AI, the smallest known for eight
  half circles.
order: 308
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirintri/8.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.17417767, 0, 1]
      - [-0.17417767, 0]
    count: 8
goals: [{ in: room }]
solution:
  - half 1: [0.20112306, 0, 0]
  - half 2: [0.59801434, 0, 0]
  - half 3: [0.28721158, 0.15733117, 317.52733928]
  - half 4: [0.8932367, 0.18491946, 120]
  - half 5: [0.60056153, 0.34349238, 348.69734414]
  - half 6: [0.57886574, 0.34782867, 168.69734414]
  - half 7: [0.29887694, 0.51767005, 240]
  - half 8: [0.60056153, 0.69184773, 120]
`;export{n as default};
