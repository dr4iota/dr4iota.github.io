const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-circle-5
title: Five in a circle
game: half-circles
click: 0
task: Fit the five half circles into the circle.
about: >-
  Lam Yik Kit found this circle in 2026 with the help of an AI, the smallest known for five half
  circles.
order: 205
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirincir/5.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.55592536, 0, 1]
      - [-0.55592536, 0]
    count: 5
goals: [{ in: room }]
solution:
  - half 1: [-0.0740083, -0.43786419, 119.80937997]
  - half 2: [0.40430235, -0.18368965, 222.94623982]
  - half 3: [-0.40510675, 0.18190877, 65.81805571]
  - half 4: [0.20750849, 0.18906739, 90]
  - half 5: [0.20750849, 0.39260987, 270]
`;export{n as default};
