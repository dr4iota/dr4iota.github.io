const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-8-square
title: Eight in a square
game: disks-in-square
task: Fit the eight disks into the square.
about: >-
  J. Schaer and A. Meir proved in 1965 that no smaller square holds eight.
order: 8
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/8.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.17054068, count: 8, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.17054069, 0.17054069]
  - disk 2: [0.82945931, 0.17054069]
  - disk 3: [0.5, 0.25881905]
  - disk 4: [0.25881905, 0.5]
  - disk 5: [0.74118095, 0.5]
  - disk 6: [0.5, 0.74118095]
  - disk 7: [0.17054069, 0.82945931]
  - disk 8: [0.82945931, 0.82945931]
`;export{n as default};
