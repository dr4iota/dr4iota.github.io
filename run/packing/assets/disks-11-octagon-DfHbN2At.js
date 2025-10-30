const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-octagon
title: Eleven in an octagon
game: disks-in-polygon
task: Fit the eleven disks into the octagon.
about: >-
  Eckard Specht found this octagon in 2020, the smallest known for eleven disks.
order: 411
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinoct/11.json
room:
  polygon:
    - [-0.5, -1.20710678]
    - [0.5, -1.20710678]
    - [1.20710678, -0.5]
    - [1.20710678, 0.5]
    - [0.5, 1.20710678]
    - [-0.5, 1.20710678]
    - [-1.20710678, 0.5]
    - [-1.20710678, -0.5]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.31299613, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.45858397, -0.80587942]
  - disk 2: [0.65437022, -0.61009317]
  - disk 3: [0.0512052, -0.44258707]
  - disk 4: [-0.89411064, -0.35623194]
  - disk 5: [0.89411064, -0.03182778]
  - disk 6: [-0.38432146, 0.00706041]
  - disk 7: [0.22284801, 0.15941382]
  - disk 8: [-0.89411064, 0.37035275]
  - disk 9: [0.70087126, 0.56359214]
  - disk 10: [-0.45146726, 0.81299614]
  - disk 11: [0.16924747, 0.89411064]
`;export{n as default};
