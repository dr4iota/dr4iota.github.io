const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-triangle-26
title: Twenty-six in a triangle
game: squares-in-triangle
click: 0
task: Fit the twenty-six squares into the triangle. Some line up with no side.
about: >-
  Joshua Wolk found this triangle in 2026, the smallest known for twenty-six squares.
order: 26
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squintri/26.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.11617026, 0]
      - [0.11617026, 0.11617026]
      - [0, 0.11617026]
    count: 26
goals: [{ in: room }]
solution:
  - square 1: [0.33535466, 0, 0]
  - square 2: [0.45152492, 0, 0]
  - square 3: [0.56769518, 0, 0]
  - square 4: [0.68387856, 0, 0]
  - square 5: [0.81674719, 0, 0]
  - square 6: [0.03353547, 0.05808513, 330]
  - square 7: [0.16767733, 0.05808513, 330]
  - square 8: [0.633506, 0.11617026, 0]
  - square 9: [0.74967626, 0.11617026, 0]
  - square 10: [0.40085202, 0.11618769, 359.99460478]
  - square 11: [0.51732443, 0.11898957, 359.99954442]
  - square 12: [0.0916206, 0.15869153, 330]
  - square 13: [0.22576246, 0.15869153, 330]
  - square 14: [0.14970573, 0.25929792, 330]
  - square 15: [0.68261695, 0.23234052, 0]
  - square 16: [0.36774683, 0.21085867, 33.12349488]
  - square 17: [0.5324566, 0.27409305, 338.93615165]
  - square 18: [0.4616871, 0.27947629, 33.12349488]
  - square 19: [0.21615241, 0.37438696, 330]
  - square 20: [0.66526959, 0.34742956, 30]
  - square 21: [0.27423754, 0.47499336, 330]
  - square 22: [0.4820284, 0.43247209, 30]
  - square 23: [0.60718446, 0.44803595, 30]
  - square 24: [0.42394327, 0.53307849, 30]
  - square 25: [0.54909933, 0.54864235, 30]
  - square 26: [0.4910142, 0.64924875, 30]
`;export{n as default};
