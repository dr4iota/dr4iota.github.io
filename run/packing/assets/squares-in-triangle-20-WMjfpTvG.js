const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-triangle-20
title: Twenty in a triangle
game: squares-in-triangle
click: 0
task: Fit the twenty squares into the triangle. Some line up with no side.
about: >-
  Haowei Lin found this triangle in 2026, the smallest known for twenty squares.
order: 20
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squintri/20.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.13128607, 0]
      - [0.13128607, 0.13128607]
      - [0, 0.13128607]
    count: 20
goals: [{ in: room }]
solution:
  - square 1: [0.07579805, 0, 0]
  - square 2: [0.20708412, 0, 0]
  - square 3: [0.3383702, 0, 0]
  - square 4: [0.53023036, 0, 0]
  - square 5: [0.66154134, 0, 0]
  - square 6: [0.79285232, 0, 0]
  - square 7: [0.40183269, 0.17341451, 328.15362896]
  - square 8: [0.58583176, 0.13128607, 0]
  - square 9: [0.71711783, 0.13128607, 0]
  - square 10: [0.11369708, 0.19692911, 330]
  - square 11: [0.31941721, 0.2894897, 329.92108098]
  - square 12: [0.53892852, 0.24280911, 22.8484909]
  - square 13: [0.1798147, 0.31035218, 330]
  - square 14: [0.68551159, 0.26739496, 28.66503622]
  - square 15: [0.4727708, 0.35739764, 22.8484909]
  - square 16: [0.24498315, 0.42432326, 330]
  - square 17: [0.62630592, 0.38468498, 30]
  - square 18: [0.4226784, 0.48110907, 42.88478249]
  - square 19: [0.56066289, 0.49838206, 30]
  - square 20: [0.39641262, 0.6865804, 329.95926885]
`;export{n as default};
