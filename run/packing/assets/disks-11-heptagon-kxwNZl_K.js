const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-heptagon
title: Eleven in a heptagon
game: disks-in-polygon
task: Fit the eleven disks into the heptagon.
about: >-
  Eckard Specht found this heptagon in 2020, the smallest known for eleven disks.
order: 311
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinhep/11.json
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
  disk: { disk: 0.27371056, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.36818794, -0.76455014]
  - disk 2: [0.36818794, -0.76455014]
  - disk 3: [0, -0.35944827]
  - disk 4: [-0.70949943, -0.33655907]
  - disk 5: [0.70949943, -0.33655907]
  - disk 6: [-0.35022521, 0.07646867]
  - disk 7: [0.19178025, 0.15327994]
  - disk 8: [0.73623316, 0.21020888]
  - disk 9: [-0.66444665, 0.52472615]
  - disk 10: [0.36663661, 0.67202375]
  - disk 11: [-0.17276401, 0.76538787]
`;export{n as default};
