const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-square
title: Eleven in a square
game: disks-in-square
task: Fit the eleven disks into the square.
about: >-
  R. Peikert and others proved in 1991 that no smaller square holds eleven. Two of the disks
  have room to move.
order: 11
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/11.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.14239923, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.14239924, 0.14239924]
  - disk 2: [0.42719771, 0.14239924]
  - disk 3: [0.8432825, 0.15668903]
  - disk 4: [0.58250656, 0.38112363]
  - disk 5: [0.14239924, 0.42719771]
  - disk 6: [0.85760076, 0.4548349]
  - disk 7: [0.38112363, 0.58250656]
  - disk 8: [0.65621783, 0.65621783]
  - disk 9: [0.15668903, 0.8432825]
  - disk 10: [0.4548349, 0.85760076]
  - disk 11: [0.85760076, 0.85760076]
`;export{n as default};
