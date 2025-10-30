const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-9-hexagon
title: Nine in a hexagon
game: disks-in-polygon
task: Fit the nine disks into the hexagon.
about: >-
  David W. Cantrell found this hexagon in 2002, the smallest known for nine disks.
order: 209
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinhex/9.json
room:
  polygon:
    - [1, 0]
    - [0.5, 0.8660254]
    - [-0.5, 0.8660254]
    - [-1, 0]
    - [-0.5, -0.8660254]
    - [0.5, -0.8660254]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.24926197, count: 9, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0, -0.61676343]
  - disk 2: [-0.46291509, -0.4317344]
  - disk 3: [0.46291509, -0.4317344]
  - disk 4: [-0.71217707, 0]
  - disk 5: [-0.21365312, 0]
  - disk 6: [0.71217707, 0]
  - disk 7: [0.24926197, 0.18502903]
  - disk 8: [-0.46291509, 0.4317344]
  - disk 9: [0, 0.61676343]
`;export{n as default};
