const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-circle-7
title: Seven in a circle
game: half-circles
click: 0
task: Fit the seven half circles into the circle.
about: >-
  Lam Yik Kit found this circle in 2026 with the help of an AI, the smallest known for seven
  half circles.
order: 207
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirincir/7.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.48756385, 0, 1]
      - [-0.48756385, 0]
    count: 7
goals: [{ in: room }]
solution:
  - half 1: [-0.07556233, -0.50683442, 190.60564639]
  - half 2: [0.45708465, -0.23165583, 261.7360598]
  - half 3: [-0.50427828, -0.0910726, 116.73606605]
  - half 4: [-0.00150296, -0.00540317, 90]
  - half 5: [-0.00150296, 0.00307053, 270]
  - half 6: [0.35770239, 0.36693296, 332.89453302]
  - half 7: [-0.23389885, 0.45594093, 46.02831816]
`;export{n as default};
