const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-square-3
title: Three in a square
game: half-circles
click: 0
task: Fit the three half circles into the square.
about: >-
  Lam Yik Kit found this square in 2026 with the help of an AI, the smallest known for three
  half circles.
order: 103
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsqu/3.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.41421356, 0, 1]
      - [-0.41421356, 0]
    count: 3
goals: [{ in: room }]
solution:
  - half 1: [0.41421356, 0.41421356, 135]
  - half 2: [1, 0.41421356, 90]
  - half 3: [0.41421356, 1, 180]
`;export{n as default};
