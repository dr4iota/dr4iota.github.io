const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-16-half-circle
title: Sixteen in a half circle
game: disks-in-shape
task: Fit the sixteen disks into the half circle.
about: >-
  David A. Paterson found this half circle in 2009, the smallest known for sixteen disks. Two of
  the disks have room to move.
order: 116
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsemcir/16.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.15191122, count: 16, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.83437255, 0.15191122]
  - disk 2: [-0.23482265, 0.15191122]
  - disk 3: [0.23482265, 0.15191122]
  - disk 4: [0.83437255, 0.15191122]
  - disk 5: [-0.5345976, 0.20133855]
  - disk 6: [0.5345976, 0.20133855]
  - disk 7: [0, 0.34469712]
  - disk 8: [-0.7272904, 0.43623761]
  - disk 9: [0.7272904, 0.43623761]
  - disk 10: [-0.31215932, 0.44737631]
  - disk 11: [0.28091754, 0.47193409]
  - disk 12: [0, 0.64851957]
  - disk 13: [-0.52686886, 0.6645779]
  - disk 14: [0.52686886, 0.6645779]
  - disk 15: [-0.25882974, 0.80762723]
  - disk 16: [0.25882974, 0.80762723]
`;export{n as default};
