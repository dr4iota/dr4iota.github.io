const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-9-box
title: Nine in a box
game: disks-in-shape
task: Fit the nine disks into the box.
about: >-
  Eckard Specht found this box in 2010, the smallest of its shape known for nine disks. One of
  the disks has room to move.
order: 409
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirindom/9.json
room: { rect: [2, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.2213073, count: 9, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.22130731, 0.22130731]
  - disk 2: [0.90860249, 0.22130731]
  - disk 3: [1.35121711, 0.22130731]
  - disk 4: [1.77869269, 0.33607807]
  - disk 5: [0.57252442, 0.50933375]
  - disk 6: [1.35121711, 0.66392193]
  - disk 7: [0.22130731, 0.77869269]
  - disk 8: [0.92374153, 0.77869269]
  - disk 9: [1.77869269, 0.77869269]
`;export{n as default};
