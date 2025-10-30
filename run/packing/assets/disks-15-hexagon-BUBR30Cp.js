const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-15-hexagon
title: Fifteen in a hexagon
game: disks-in-polygon
task: Fit the fifteen disks into the hexagon.
about: >-
  David W. Cantrell found this hexagon in 2006, the smallest known for fifteen disks.
order: 215
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinhex/15.json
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
  disk: { disk: 0.20155921, count: 15, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.38362974, -0.66446619]
  - disk 2: [0.01948869, -0.66446619]
  - disk 3: [0.41814868, -0.60467763]
  - disk 4: [-0.38362974, -0.26134777]
  - disk 5: [0.01948869, -0.26134777]
  - disk 6: [0.41814868, -0.20155921]
  - disk 7: [-0.73274053, -0.05978856]
  - disk 8: [0.76725947, 0]
  - disk 9: [-0.23607815, 0.11379619]
  - disk 10: [0.21658947, 0.14755158]
  - disk 11: [-0.58518895, 0.3153554]
  - disk 12: [0.56570026, 0.34911079]
  - disk 13: [-0.03451894, 0.46290698]
  - disk 14: [-0.38362974, 0.66446619]
  - disk 15: [0.31459185, 0.66446619]
`;export{n as default};
