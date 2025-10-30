const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-7-box
title: Seven in a box
game: disks-in-shape
task: Fit the seven disks into the box.
about: >-
  Eckard Specht found this box in 2010, the smallest of its shape known for seven disks.
order: 407
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirindom/7.json
room: { rect: [2, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.25433309, count: 7, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.38598559, 0.2543331]
  - disk 2: [1.10534822, 0.2543331]
  - disk 3: [1.61401441, 0.2543331]
  - disk 4: [0.7456669, 0.61401441]
  - disk 5: [0.2543331, 0.7456669]
  - disk 6: [1.23700071, 0.7456669]
  - disk 7: [1.7456669, 0.7456669]
`;export{n as default};
