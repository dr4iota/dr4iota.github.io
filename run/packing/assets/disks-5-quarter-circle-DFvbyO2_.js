const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-5-quarter-circle
title: Five in a quarter circle
game: disks-in-shape
task: Fit the five disks into the quarter circle.
about: >-
  David A. Paterson found this quarter circle in 2010, the smallest known for five disks. One of
  the disks has room to move.
order: 205
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinquacir/5.json
room: { polygon: [[0, 0], [1, 0, 0.41421356], [0, 1]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.18096053, count: 5, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.43687737, 0.18096053]
  - disk 2: [0.79879843, 0.18096053]
  - disk 3: [0.18096053, 0.43687737]
  - disk 4: [0.60897126, 0.54356335]
  - disk 5: [0.18096053, 0.79879843]
`;export{e as default};
