const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-triangle-10
title: Ten in a triangle
game: squares-in-triangle
click: 0
task: Fit the ten squares into the triangle.
about: >-
  Erich Friedman found this triangle in 1997, the smallest known for ten squares.
order: 10
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squintri/10.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.1830127, 0]
      - [0.1830127, 0.1830127]
      - [0, 0.1830127]
    count: 10
goals: [{ in: room }]
solution:
  - square 1: [0.10566243, 0, 0]
  - square 2: [0.28867514, 0, 0]
  - square 3: [0.52831216, 0, 0]
  - square 4: [0.71132487, 0, 0]
  - square 5: [0.48584392, 0.15849365, 30]
  - square 6: [0.15849365, 0.27451905, 330]
  - square 7: [0.6829761, 0.1830761, 30]
  - square 8: [0.25, 0.4330127, 330]
  - square 9: [0.5911988, 0.34203905, 30]
  - square 10: [0.35895992, 0.62169158, 325.70429929]
`;export{n as default};
