const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-10-quarter-circle
title: Ten in a quarter circle
game: disks-in-shape
task: Fit the ten disks into the quarter circle.
about: >-
  David W. Cantrell found this quarter circle in 2010, the smallest known for ten disks. One of
  the disks has room to move.
order: 210
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinquacir/10.json
room: { polygon: [[0, 0], [1, 0, 0.41421356], [0, 1]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.13507298, count: 10, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.32629923, 0.13507299]
  - disk 2: [0.85431495, 0.13507299]
  - disk 3: [0.59030709, 0.19233289]
  - disk 4: [0.13507299, 0.32589062]
  - disk 5: [0.76990967, 0.39412921]
  - disk 6: [0.41033609, 0.42869701]
  - disk 7: [0.19138264, 0.59010278]
  - disk 8: [0.61076686, 0.61242353]
  - disk 9: [0.39204226, 0.77097445]
  - disk 10: [0.13507299, 0.85431495]
`;export{n as default};
