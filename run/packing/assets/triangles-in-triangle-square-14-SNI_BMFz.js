const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-square-14
title: Fourteen in a square
game: triangles-in-square
click: 0
task: Fit the fourteen triangles into the square. They do not all line up.
about: >-
  David W. Cantrell found this square in 2002, the smallest known for fourteen triangles.
order: 14
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triinsqu/14.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.36683475, 0]
      - [0.18341738, 0.31768821]
    count: 14
goals: [{ in: room }]
solution:
  - triangle 1: [0.26633049, 0, 0]
  - triangle 2: [0.63316525, 0, 0]
  - triangle 3: [0.00031072, 0.00006501, 29.58810152]
  - triangle 4: [0.44974787, 0.31768821, 300]
  - triangle 5: [0, 0.42292023, 324.79576274]
  - triangle 6: [0.6669843, 0.4232348, 324.79576274]
  - triangle 7: [0.30325446, 0.25001191, 24.79576274]
  - triangle 8: [0.36372983, 0.59614312, 324.79576274]
  - triangle 9: [0, 0.42292023, 24.79576274]
  - triangle 10: [0.6669843, 0.4232348, 24.79576274]
  - triangle 11: [0.18341738, 0.68231179, 0]
  - triangle 12: [0.66424723, 0.85159024, 323.75603303]
  - triangle 13: [0, 1, 300]
  - triangle 14: [0.36683476, 1, 300]
`;export{n as default};
