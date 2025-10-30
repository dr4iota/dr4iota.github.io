const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-11-triangle
title: Eleven in a triangle
game: disks-in-triangle
task: Fit the eleven disks into the triangle.
about: >-
  Hans Melissen proved in 1993 that no smaller triangle holds eleven. One of the disks has room
  to move.
order: 11
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirintri/11.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.09319588, count: 11, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.16142, 0.09319588]
  - disk 2: [0.46579647, 0.09319588]
  - disk 3: [0.65218824, 0.09319588]
  - disk 4: [0.83858, 0.09319588]
  - disk 5: [0.31360824, 0.20080922]
  - disk 6: [0.74538412, 0.25461588]
  - disk 7: [0.49999244, 0.30838527]
  - disk 8: [0.33071, 0.38641476]
  - disk 9: [0.65218824, 0.41603588]
  - disk 10: [0.48289824, 0.4940281]
  - disk 11: [0.5, 0.67963364]
`;export{n as default};
