const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-6-heptagon
title: Six in a heptagon
game: disks-in-polygon
task: Fit the six disks into the heptagon.
about: >-
  Eckard Specht found this heptagon in 2020, the smallest known for six disks. One of the disks
  has room to move.
order: 306
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinhep/6.json
room:
  polygon:
    - [-0.5, -1.0382607]
    - [0.5, -1.0382607]
    - [1.1234898, -0.25642922]
    - [0.90096887, 0.7184987]
    - [0, 1.15238244]
    - [-0.90096887, 0.7184987]
    - [-1.1234898, -0.25642922]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.36204132, count: 6, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.21694379, -0.67621938]
  - disk 2: [0.48058695, -0.4819347]
  - disk 3: [-0.73172911, -0.16701239]
  - disk 4: [-0.03419837, 0.02727229]
  - disk 5: [0.61087247, 0.35921972]
  - disk 6: [0, 0.75054688]
`;export{n as default};
