const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-half-circle
title: Eleven in a half circle
game: disks-in-shape
task: Fit the eleven disks into the half circle.
about: >-
  David A. Paterson found this half circle in 2009, the smallest known for eleven disks.
order: 111
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsemcir/11.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.18081329, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.79898273, 0.1808133]
  - disk 2: [-0.43735614, 0.1808133]
  - disk 3: [0.09252677, 0.1808133]
  - disk 4: [0.79898273, 0.1808133]
  - disk 5: [0.44575475, 0.25829739]
  - disk 6: [-0.17241469, 0.42694298]
  - disk 7: [-0.6432814, 0.507204]
  - disk 8: [0.20094695, 0.52580439]
  - disk 9: [0.55417493, 0.60328849]
  - disk 10: [-0.36222095, 0.73475359]
  - disk 11: [-0.01057289, 0.81911847]
`;export{n as default};
