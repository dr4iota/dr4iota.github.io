const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-7-l
title: Seven in an L
game: disks-in-shape
task: Fit the seven disks into the L.
about: >-
  David W. Cantrell found this L in 2005, the smallest of its shape known for seven disks.
order: 507
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinl/7.json
room:
  polygon: [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.29466702, count: 7, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.85995002, 0.29466702]
  - disk 2: [1.70533298, 0.29466702]
  - disk 3: [0.29466702, 0.46130959]
  - disk 4: [1.2826415, 0.70533298]
  - disk 5: [0.7173585, 0.87197554]
  - disk 6: [0.29466702, 1.2826415]
  - disk 7: [0.70533298, 1.70533298]
`;export{n as default};
