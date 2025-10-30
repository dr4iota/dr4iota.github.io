const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-22-square
title: Twenty-two in a square
game: disks-in-square
task: Fit the twenty-two disks into the square.
about: >-
  K. J. Nurmela and P. R. J. Östergård proved in 1999 that no smaller square holds twenty-two.
  One of the disks has room to move.
order: 22
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/22.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.10566529, count: 22, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.1056653, 0.1056653]
  - disk 2: [0.31699589, 0.1056653]
  - disk 3: [0.52832648, 0.1056653]
  - disk 4: [0.8943347, 0.1056653]
  - disk 5: [0.71133059, 0.21135406]
  - disk 6: [0.1056653, 0.31699589]
  - disk 7: [0.31699589, 0.31699589]
  - disk 8: [0.52832648, 0.31704282]
  - disk 9: [0.8943347, 0.31704283]
  - disk 10: [0.71133059, 0.42273159]
  - disk 11: [0.1056653, 0.52832648]
  - disk 12: [0.31704282, 0.52832648]
  - disk 13: [0.8943347, 0.52842035]
  - disk 14: [0.52837334, 0.52850147]
  - disk 15: [0.6813834, 0.6813834]
  - disk 16: [0.21135406, 0.71133059]
  - disk 17: [0.42797404, 0.71446006]
  - disk 18: [0.8943347, 0.73975094]
  - disk 19: [0.1056653, 0.8943347]
  - disk 20: [0.31704283, 0.8943347]
  - disk 21: [0.53890525, 0.8943347]
  - disk 22: [0.75023585, 0.8943347]
`;export{n as default};
