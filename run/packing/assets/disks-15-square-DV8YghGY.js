const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-15-square
title: Fifteen in a square
game: disks-in-square
task: Fit the fifteen disks into the square.
about: >-
  R. Peikert and others proved in 1991 that no smaller square holds fifteen.
order: 15
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/15.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.12716654, count: 15, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.12716655, 0.12716655]
  - disk 2: [0.38149964, 0.12716655]
  - disk 3: [0.87283345, 0.12716655]
  - disk 4: [0.62716655, 0.1929928]
  - disk 5: [0.12716655, 0.38149964]
  - disk 6: [0.38149964, 0.38149964]
  - disk 7: [0.87283345, 0.38149964]
  - disk 8: [0.62716655, 0.44732589]
  - disk 9: [0.1929928, 0.62716655]
  - disk 10: [0.44732589, 0.62716655]
  - disk 11: [0.8070072, 0.62716655]
  - disk 12: [0.62716655, 0.8070072]
  - disk 13: [0.12716655, 0.87283345]
  - disk 14: [0.38149964, 0.87283345]
  - disk 15: [0.87283345, 0.87283345]
`;export{n as default};
