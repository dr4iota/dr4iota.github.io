const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-10-pentagon
title: Ten in a pentagon
game: disks-in-polygon
task: Fit the ten disks into the pentagon.
about: >-
  George Sicherman found this pentagon in 2012, the smallest known for ten disks. Two of the
  disks have room to move.
order: 110
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinpen/10.json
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
  disk: { disk: 0.19626343, count: 10, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.35740627, -0.49192752]
  - disk 2: [-0.04185299, -0.49068819]
  - disk 3: [-0.40813847, -0.33298225]
  - disk 4: [0.22115615, -0.12380627]
  - disk 5: [-0.14143699, 0.02653852]
  - disk 6: [-0.53329705, 0.04940865]
  - disk 7: [0.54776105, 0.09392426]
  - disk 8: [0.19589842, 0.26790713]
  - disk 9: [-0.31756091, 0.37733435]
  - disk 10: [0, 0.60805586]
`;export{n as default};
