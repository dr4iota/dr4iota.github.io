const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-half-circle-7
title: Seven in a half circle
game: half-circles
click: 0
task: Fit the seven half circles into the large one.
about: >-
  Lam Yik Kit found this half circle in 2026 with the help of an AI, the smallest known for
  seven half circles.
order: 407
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsemcir/7.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.34216679, 0, 1]
      - [-0.34216679, 0]
    count: 7
goals: [{ in: room }]
solution:
  - half 1: [-0.22607689, 0, 0]
  - half 2: [0.6578332, 0, 0]
  - half 3: [-0.63687208, 0.1647376, 28.78041262]
  - half 4: [0.49162943, 0.43708698, 342.79308523]
  - half 5: [-0.46598053, 0.46433466, 337.52931404]
  - half 6: [0.21587816, 0.52248273, 162.79308523]
  - half 7: [0.02672552, 0.93925909, 178.37015516]
`;export{n as default};
