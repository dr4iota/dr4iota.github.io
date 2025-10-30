const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-triangle-15
title: Fifteen in a triangle
game: squares-in-triangle
click: 0
task: Fit the fifteen squares into the triangle.
about: >-
  Erich Friedman found this triangle in 1997, the smallest known for fifteen squares.
order: 15
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squintri/15.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.15470053, 0]
      - [0.15470053, 0.15470053]
      - [0, 0.15470053]
    count: 15
goals: [{ in: room }]
solution:
  - square 1: [0.0893164, 0, 0]
  - square 2: [0.24401694, 0, 0]
  - square 3: [0.39871748, 0, 0]
  - square 4: [0.64273441, 1e-8, 30]
  - square 5: [0.82136721, 1e-8, 30]
  - square 6: [0.1786328, 0.15470054, 0]
  - square 7: [0.33333334, 0.15470054, 0]
  - square 8: [0.56538414, 0.1339746, 30]
  - square 9: [0.74401694, 0.1339746, 30]
  - square 10: [0.66666667, 0.2679492, 30]
  - square 11: [0.38995767, 0.36602541, 330]
  - square 12: [0.223291, 0.38675135, 330]
  - square 13: [0.46730794, 0.5, 330]
  - square 14: [0.30064127, 0.52072594, 330]
  - square 15: [0.37799154, 0.65470054, 330]
`;export{n as default};
