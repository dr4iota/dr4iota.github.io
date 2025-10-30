const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-half-circle-5
title: Five in a half circle
game: half-circles
click: 0
task: Fit the five half circles into the large one.
about: >-
  Lam Yik Kit found this half circle in 2026 with the help of an AI, the smallest known for five
  half circles.
order: 405
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsemcir/5.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.40145821, 0, 1]
      - [-0.40145821, 0]
    count: 5
goals: [{ in: room }]
solution:
  - half 1: [-0.12785663, 0, 0]
  - half 2: [-0.82320265, 0.40145821, 244.00250462]
  - half 3: [0.5674894, 0.40145821, 164.85662505]
  - half 4: [0.39754145, 0.44745174, 344.85662505]
  - half 5: [-0.04443367, 0.59689021, 40.68855197]
`;export{n as default};
