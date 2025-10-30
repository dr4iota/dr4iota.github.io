const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-19-square
title: Nineteen in a square
game: disks-in-square
task: Fit the nineteen disks into the square.
about: >-
  R. Peikert and others proved in 1991 that no smaller square holds nineteen. Two of the disks
  have room to move.
order: 19
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinsqu/19.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.11226543, count: 19, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.11226544, 0.11226544]
  - disk 2: [0.50116432, 0.11226544]
  - disk 3: [0.88773456, 0.11226544]
  - disk 4: [0.30671488, 0.22453088]
  - disk 5: [0.69444944, 0.22652381]
  - disk 6: [0.11226544, 0.33679631]
  - disk 7: [0.5, 0.33878925]
  - disk 8: [0.88773456, 0.34078219]
  - disk 9: [0.30555056, 0.45105469]
  - disk 10: [0.69328512, 0.45304762]
  - disk 11: [0.11226544, 0.56531306]
  - disk 12: [0.49883568, 0.56531306]
  - disk 13: [0.88773456, 0.56531306]
  - disk 14: [0.69328512, 0.6775785]
  - disk 15: [0.30555056, 0.67957143]
  - disk 16: [0.12776359, 0.87221396]
  - disk 17: [0.87221396, 0.87221396]
  - disk 18: [0.38970652, 0.88773456]
  - disk 19: [0.6142374, 0.88773456]
`;export{n as default};
