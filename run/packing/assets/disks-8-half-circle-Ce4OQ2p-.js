const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-8-half-circle
title: Eight in a half circle
game: disks-in-shape
task: Fit the eight disks into the half circle.
about: >-
  David A. Paterson found this half circle in 2009, the smallest known for eight disks. One of
  the disks has room to move.
order: 108
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsemcir/8.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.20560464, count: 8, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.76732699, 0.20560465]
  - disk 2: [-0.35611769, 0.20560465]
  - disk 3: [0.35611769, 0.20560465]
  - disk 4: [0.76732699, 0.20560465]
  - disk 5: [0, 0.41120929]
  - disk 6: [-0.56172234, 0.56172234]
  - disk 7: [0.45438627, 0.63326231]
  - disk 8: [-0.20560465, 0.76732699]
`;export{n as default};
