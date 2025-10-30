const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-circle-3
title: Three in a circle
game: half-circles
click: 0
task: Fit the three half circles into the circle.
about: >-
  Lam Yik Kit found this circle in 2026 with the help of an AI, the smallest known for three
  half circles.
order: 203
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirincir/3.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.69783052, 0, 1]
      - [-0.69783052, 0]
    count: 3
goals: [{ in: room }]
solution:
  - half 1: [0.19506911, -0.23076923, 220.20781871]
  - half 2: [-0.2554237, 0.30216948, 180]
  - half 3: [0, 0.30216948, 0]
`;export{n as default};
