const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-square-8
title: Eight in a square
game: half-circles
click: 0
task: Fit the eight half circles into the square.
about: >-
  Lam Yik Kit found this square in 2026 with the help of an AI, the smallest known for eight
  half circles.
order: 108
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsqu/8.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.2614078, 0, 1]
      - [-0.2614078, 0]
    count: 8
goals: [{ in: room }]
solution:
  - half 1: [0.56742236, 0, 0]
  - half 2: [0, 0.2614078, 270]
  - half 3: [0.52274143, 0.2702146, 26.74926931]
  - half 4: [1, 0.29362007, 90]
  - half 5: [0.2614078, 0.72302901, 156.41127443]
  - half 6: [0.73312167, 0.7385922, 54.95430046]
  - half 7: [0.7385922, 0.74639167, 234.95430046]
  - half 8: [0.28035007, 1, 180]
`;export{n as default};
