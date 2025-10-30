const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-6-octagon
title: Six in an octagon
game: disks-in-polygon
task: Fit the six disks into the octagon.
about: >-
  Paolo Amore found this octagon in 2020, the smallest known for six disks.
order: 406
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirinoct/6.json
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
  disk: { disk: 0.41513119, count: 6, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.32804703, -0.79197559]
  - disk 2: [0.74032076, -0.37970186]
  - disk 3: [-0.01031937, -0.02491317]
  - disk 4: [-0.79197559, 0.25499607]
  - disk 5: [0.67225671, 0.44776591]
  - disk 6: [-0.15873897, 0.79197559]
`;export{n as default};
