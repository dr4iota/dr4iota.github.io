const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-7-right-triangle
title: Seven in a right triangle
game: disks-in-shape
task: Fit the seven disks into the right triangle.
about: >-
  Yinfeng Xu proved in 1996 that no smaller right triangle of this shape holds seven. Two of the
  disks have room to move.
order: 307
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirintan/7.json
room: { polygon: [[0, 0], [1, 0], [0, 1]] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.12222972, count: 7, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.12222973, 0.12222973]
  - disk 2: [0.36668919, 0.12222973]
  - disk 3: [0.68816101, 0.12222973]
  - disk 4: [0.5, 0.32714106]
  - disk 5: [0.12222973, 0.36668919]
  - disk 6: [0.32714106, 0.5]
  - disk 7: [0.12222973, 0.68767518]
`;export{n as default};
