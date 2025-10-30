const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-9
title: Nine in a circle
game: triangles-in-circle
click: 0
task: Fit the nine triangles into the circle. They do not all line up.
about: >-
  David W. Cantrell found this circle in 2002, the smallest known for nine triangles.
order: 9
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/9.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.7605996, 0]
      - [0.3802998, 0.65869858]
    count: 9
goals: [{ in: room }]
solution:
  - triangle 1: [-0.59434258, -0.80421197, 345.88647349]
  - triangle 2: [0.14329792, -0.98967959, 30.59098233]
  - triangle 3: [-0.59434259, -0.80421196, 53.2582123]
  - triangle 4: [0.2574472, -0.06756166, 315.29549116]
  - triangle 5: [-0.42880031, -0.15847099, 352.86320385]
  - triangle 6: [-0.99128991, -0.1316978, 15.21545827]
  - triangle 7: [0.23050538, 0.13308234, 0]
  - triangle 8: [-0.79719637, 0.60372008, 330.51094943]
  - triangle 9: [0.13589111, 0.1976695, 51.36225474]
`;export{n as default};
