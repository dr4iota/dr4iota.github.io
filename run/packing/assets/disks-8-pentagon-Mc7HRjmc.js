const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-8-pentagon
title: Eight in a pentagon
game: disks-in-polygon
task: Fit the eight disks into the pentagon.
about: >-
  George Sicherman found this pentagon in 2012, the smallest known for eight disks. One of the
  disks has room to move.
order: 108
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinpen/8.json
room:
  polygon:
    - [-0.5, -0.68819096]
    - [0.5, -0.68819096]
    - [0.80901699, 0.26286556]
    - [0, 0.85065081]
    - [-0.80901699, 0.26286556]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.21907816, count: 8, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.3408304, -0.4691128]
  - disk 2: [0.09732592, -0.4691128]
  - disk 3: [0.43251743, -0.18692914]
  - disk 4: [-0.47622815, -0.05240137]
  - disk 5: [-0.0339181, -0.04744846]
  - disk 6: [0.45297554, 0.25074931]
  - disk 7: [-0.31143541, 0.35358424]
  - disk 8: [0.09849963, 0.50829114]
`;export{n as default};
