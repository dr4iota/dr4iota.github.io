const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-17-square
title: Seventeen in a square
game: disks-in-square
task: Fit the seventeen disks into the square.
about: >-
  R. Peikert and others proved in 1991 that no smaller square holds seventeen. One of the disks
  has room to move.
order: 17
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/17.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.11719674, count: 17, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.11719674, 0.11719674]
  - disk 2: [0.35159023, 0.11719674]
  - disk 3: [0.64840977, 0.11719674]
  - disk 4: [0.88280326, 0.11719674]
  - disk 5: [0.5, 0.29862123]
  - disk 6: [0.11719674, 0.35159023]
  - disk 7: [0.88280326, 0.35159023]
  - disk 8: [0.32678437, 0.45653466]
  - disk 9: [0.67321563, 0.45653466]
  - disk 10: [0.11719674, 0.58598371]
  - disk 11: [0.88280326, 0.58598371]
  - disk 12: [0.5, 0.61444809]
  - disk 13: [0.29862123, 0.73439349]
  - disk 14: [0.70137877, 0.73439349]
  - disk 15: [0.49998828, 0.86747941]
  - disk 16: [0.11719674, 0.88280326]
  - disk 17: [0.88280326, 0.88280326]
`;export{n as default};
