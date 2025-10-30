const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-14-square
title: Fourteen in a square
game: disks-in-square
task: Fit the fourteen disks into the square.
about: >-
  G. Wengerodt proved in 1987 that no smaller square holds fourteen. One of the disks has room
  to move.
order: 14
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/14.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.12933179, count: 14, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.12933179, 0.12933179]
  - disk 2: [0.38799538, 0.12933179]
  - disk 3: [0.64665897, 0.12933179]
  - disk 4: [0.87066821, 0.25866359]
  - disk 5: [0.12933179, 0.38799538]
  - disk 6: [0.38799538, 0.38799538]
  - disk 7: [0.64665897, 0.38799538]
  - disk 8: [0.87066821, 0.51732717]
  - disk 9: [0.12933179, 0.64665897]
  - disk 10: [0.38799538, 0.64665897]
  - disk 11: [0.64665897, 0.64665897]
  - disk 12: [0.85578975, 0.85578975]
  - disk 13: [0.25866359, 0.87066821]
  - disk 14: [0.51732717, 0.87066821]
`;export{n as default};
