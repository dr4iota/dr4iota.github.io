const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-half-circle-10
title: Ten in a half circle
game: half-circles
click: 0
task: Fit the ten half circles into the large one.
about: >-
  Lam Yik Kit found this half circle in 2026 with the help of an AI, the smallest known for ten
  half circles.
order: 410
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsemcir/10.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.28856171, 0, 1]
      - [-0.28856171, 0]
    count: 10
goals: [{ in: room }]
solution:
  - half 1: [-0.4131391, 0, 0]
  - half 2: [0.4020623, 0, 0]
  - half 3: [0.69421632, 0.15558966, 327.3714689]
  - half 4: [-0.91294265, 0.28856171, 252.45936485]
  - half 5: [0.0087395, 0.39381454, 119.6347283]
  - half 6: [-0.00177403, 0.41229561, 299.6347283]
  - half 7: [0.57531587, 0.41851654, 24.33337226]
  - half 8: [-0.41398565, 0.57858475, 113.88342157]
  - half 9: [-0.15013315, 0.69541676, 59.94547083]
  - half 10: [0.28138344, 0.91518058, 162.90931554]
`;export{n as default};
