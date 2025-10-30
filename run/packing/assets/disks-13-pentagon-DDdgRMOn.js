const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-13-pentagon
title: Thirteen in a pentagon
game: disks-in-polygon
task: Fit the thirteen disks into the pentagon.
about: >-
  George Sicherman found this pentagon in 2012, the smallest known for thirteen disks. One of
  the disks has room to move.
order: 113
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinpen/13.json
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
  disk: { disk: 0.17693536, count: 13, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.19483407, -0.5112556]
  - disk 2: [0.15903665, -0.5112556]
  - disk 3: [0.44094743, -0.29736122]
  - disk 4: [-0.45083164, -0.26694076]
  - disk 5: [-0.02527581, -0.20065217]
  - disk 6: [0.26101163, 0.00734782]
  - disk 7: [-0.28127337, 0.04366266]
  - disk 8: [0.58568623, 0.148099]
  - disk 9: [-0.601017, 0.19528226]
  - disk 10: [0.00501406, 0.25166266]
  - disk 11: [0.32968867, 0.39241383]
  - disk 12: [-0.31472957, 0.40328226]
  - disk 13: [0.01637669, 0.61891478]
`;export{n as default};
