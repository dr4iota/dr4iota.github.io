const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-17
title: Seventeen in a circle
game: squares-in-circle
click: 0
task: Fit the seventeen squares into the circle. They do not all line up.
about: >-
  Milan Kovacic found this circle in 2026, the smallest known for seventeen squares.
order: 17
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/17.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.37356998, 0]
      - [0.37356998, 0.37356998]
      - [0, 0.37356998]
    count: 17
goals: [{ in: room }]
solution:
  - square 1: [-0.20183011, -0.97942054, 3.93201115]
  - square 2: [0.16501439, -0.86874971, 3.93201115]
  - square 3: [-0.58800509, -0.80885722, 3.93201115]
  - square 4: [-0.2274468, -0.60672989, 3.93201115]
  - square 5: [0.45774041, -0.44276103, 333.00864082]
  - square 6: [-0.88628584, -0.46313864, 5.64934895]
  - square 7: [-0.16030631, -0.22766362, 3.93201115]
  - square 8: [0.21337328, -0.21643471, 3.93201115]
  - square 9: [-0.5360598, -0.20871978, 3.93201115]
  - square 10: [0.58050085, -0.10988216, 0]
  - square 11: [-0.94855283, -0.0569511, 0]
  - square 12: [0.02351071, 0.17064373, 0]
  - square 13: [-0.35005928, 0.18958757, 0]
  - square 14: [0.3970807, 0.26368783, 0]
  - square 15: [-0.72362927, 0.31661888, 0]
  - square 16: [0.02351071, 0.54421372, 0]
  - square 17: [-0.35005928, 0.56315756, 0]
`;export{n as default};
