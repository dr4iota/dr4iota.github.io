const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-circle-11
title: Eleven in a circle
game: half-circles
click: 0
task: Fit the eleven half circles into the circle.
about: >-
  August Zonkjer found this circle in 2026 with the help of an AI, the smallest known for eleven
  half circles.
order: 211
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirincir/11.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.38220393, 0, 1]
      - [-0.38220393, 0]
    count: 11
goals: [{ in: room }]
solution:
  - half 1: [-0.17412721, -0.59274926, 154.03852297]
  - half 2: [0.46079997, -0.41150378, 265.04910318]
  - half 3: [0.20868482, -0.35403912, 127.12771768]
  - half 4: [-0.87679826, -0.29179611, 288.40730409]
  - half 5: [0.488601, -0.09056887, 85.04910318]
  - half 6: [-0.49459432, -0.05450971, 270]
  - half 7: [0.89870952, 0.21503802, 103.45640727]
  - half 8: [-0.49459432, 0.37020053, 90]
  - half 9: [-0.11373625, 0.38007881, 269.66090918]
  - half 10: [0.22463297, 0.57551021, 312.01589046]
  - half 11: [-0.11239038, 0.60748693, 89.66090918]
`;export{n as default};
