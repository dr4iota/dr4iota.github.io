const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-right-triangle
title: Eleven in a right triangle
game: disks-in-shape
task: Fit the eleven disks into the right triangle.
about: >-
  David W. Cantrell found this right triangle in 2005, the smallest of its shape known for
  eleven disks. One of the disks has room to move.
order: 311
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirintan/11.json
room: { polygon: [[0, 0], [1, 0], [0, 1]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.0994121, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.11765456, 0.0994121]
  - disk 2: [0.47881806, 0.0994121]
  - disk 3: [0.75999795, 0.0994121]
  - disk 4: [0.29823631, 0.18260644]
  - disk 5: [0.619408, 0.24000205]
  - disk 6: [0.0994121, 0.29739765]
  - disk 7: [0.27999385, 0.380592]
  - disk 8: [0.47881806, 0.380592]
  - disk 9: [0.0994121, 0.49622186]
  - disk 10: [0.27999385, 0.5794162]
  - disk 11: [0.09942205, 0.73174399]
`;export{n as default};
