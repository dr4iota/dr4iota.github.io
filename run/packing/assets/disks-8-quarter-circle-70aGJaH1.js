const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-8-quarter-circle
title: Eight in a quarter circle
game: disks-in-shape
task: Fit the eight disks into the quarter circle.
about: >-
  David A. Paterson found this quarter circle in 2010, the smallest known for eight disks. One
  of the disks has room to move.
order: 208
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinquacir/8.json
room: { polygon: [[0, 0], [1, 0, 0.41421356], [0, 1]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.1501548, count: 8, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.53616536, 0.15015481]
  - disk 2: [0.83647498, 0.15015481]
  - disk 3: [0.21633144, 0.15285379]
  - disk 4: [0.43171456, 0.43171456]
  - disk 5: [0.73202417, 0.43171456]
  - disk 6: [0.15015481, 0.53616536]
  - disk 7: [0.43171456, 0.73202417]
  - disk 8: [0.15015481, 0.83647498]
`;export{n as default};
