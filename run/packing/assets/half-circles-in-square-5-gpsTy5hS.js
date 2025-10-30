const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-square-5
title: Five in a square
game: half-circles
click: 0
task: Fit the five half circles into the square.
about: >-
  Lam Yik Kit found this square in 2026 with the help of an AI, the smallest known for five half
  circles.
order: 105
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsqu/5.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.32042805, 0, 1]
      - [-0.32042805, 0]
    count: 5
goals: [{ in: room }]
solution:
  - half 1: [0.43795643, 0, 0]
  - half 2: [0.67957194, 0.21376174, 318.1553624]
  - half 3: [0.32042806, 0.32385215, 41.49978565]
  - half 4: [0.32042806, 0.67957194, 25.73818312]
  - half 5: [0.67957194, 0.85461785, 206.98211239]
`;export{n as default};
