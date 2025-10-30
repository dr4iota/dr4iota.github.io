const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-17-circle
title: Seventeen in a circle
game: disks
task: Fit the seventeen disks into the circle.
about: >-
  George E. Reis found this circle in 1975, the smallest known for seventeen disks.
order: 17
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/17.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.20867966, count: 17, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.20841589, -0.76338109]
  - disk 2: [-0.20894341, -0.76323687]
  - disk 3: [0.56779944, -0.55117299]
  - disk 4: [-0.56818022, -0.55078046]
  - disk 5: [-0.00013886, -0.40186522]
  - disk 6: [0.35924468, -0.18965712]
  - disk 7: [-0.35937567, -0.1894088]
  - disk 8: [0.77539748, -0.15794498]
  - disk 9: [-0.77550645, -0.15740907]
  - disk 10: [0.00000788, 0.02279929]
  - disk 11: [0.74790478, 0.25850786]
  - disk 12: [-0.74772595, 0.25902467]
  - disk 13: [0.33095901, 0.27708292]
  - disk 14: [-0.33076744, 0.27731158]
  - disk 15: [0.00018369, 0.5315952]
  - disk 16: [0.38598545, 0.69079889]
  - disk 17: [-0.38550795, 0.69106548]
`;export{n as default};
