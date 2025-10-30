const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-triangle-8
title: Eight in a triangle
game: squares-in-triangle
click: 0
task: Fit the eight squares into the triangle. Some line up with no side.
about: >-
  David W. Cantrell found this triangle in 2002, the smallest known for eight squares.
order: 8
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squintri/8.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.18863577, 0]
      - [0.18863577, 0.18863577]
      - [0, 0.18863577]
    count: 8
goals: [{ in: room }]
solution:
  - square 1: [0.10890892, 0, 0]
  - square 2: [0.2975447, 0, 0]
  - square 3: [0.48618047, 0, 0]
  - square 4: [0.78009468, 0.0015288, 29.68298009]
  - square 5: [0.55318518, 0.29444082, 318.98048169]
  - square 6: [0.16336338, 0.28295367, 330]
  - square 7: [0.46129382, 0.28228553, 30]
  - square 8: [0.48540897, 0.51402626, 30]
`;export{n as default};
