const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-square-6
title: Six in a square
game: half-circles
click: 0
task: Fit the six half circles into the square.
about: >-
  Lam Yik Kit found this square in 2026 with the help of an AI, the smallest known for six half
  circles.
order: 106
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsqu/6.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.29583805, 0, 1]
      - [-0.29583805, 0]
    count: 6
goals: [{ in: room }]
solution:
  - half 1: [0, 0.29583806, 270]
  - half 2: [0.70416194, 0.29583806, 232.08176537]
  - half 3: [0.33350295, 0.30141856, 243.44968237]
  - half 4: [0.70416194, 0.76260456, 219.67959407]
  - half 5: [0.29583806, 0.8082446, 139.59571016]
  - half 6: [0.526976, 1, 180]
`;export{n as default};
