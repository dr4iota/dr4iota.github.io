const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-l
title: Eleven in an L
game: disks-in-shape
task: Fit the eleven disks into the L.
about: >-
  David W. Cantrell found this L in 2006, the smallest of its shape known for eleven disks.
order: 511
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinl/11.json
room:
  polygon: [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.25433309, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.2543331, 0.2543331]
  - disk 2: [1.23700071, 0.2543331]
  - disk 3: [1.7456669, 0.2543331]
  - disk 4: [0.7456669, 0.38598559]
  - disk 5: [0.38598559, 0.7456669]
  - disk 6: [1.10534822, 0.7456669]
  - disk 7: [1.61401441, 0.7456669]
  - disk 8: [0.7456669, 1.10534822]
  - disk 9: [0.2543331, 1.23700071]
  - disk 10: [0.7456669, 1.61401441]
  - disk 11: [0.2543331, 1.7456669]
`;export{n as default};
