const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-triangle-5
title: Five in a triangle
game: half-circles
click: 0
task: Fit the five half circles into the triangle.
about: >-
  Lam Yik Kit found this triangle in 2026 with the help of an AI, the smallest known for five
  half circles.
order: 305
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirintri/5.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.21771323, 0, 1]
      - [-0.21771323, 0]
    count: 5
goals: [{ in: room }]
solution:
  - half 1: [0.25139358, 0, 0]
  - half 2: [0.68682005, 0, 0]
  - half 3: [0.37256146, 0.20986891, 356.05210303]
  - half 4: [0.7513855, 0.43061294, 120]
  - half 5: [0.37256146, 0.64529537, 240]
`;export{n as default};
