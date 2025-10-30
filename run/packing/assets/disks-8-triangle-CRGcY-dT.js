const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-8-triangle
title: Eight in a triangle
game: disks-in-triangle
task: Fit the eight disks into the triangle.
about: >-
  Hans Melissen proved in 1993 that no smaller triangle holds eight.
order: 8
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirintri/8.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.10759849, count: 8, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.18636607, 0.1075985]
  - disk 2: [0.40156306, 0.1075985]
  - disk 3: [0.81363393, 0.1075985]
  - disk 4: [0.6075985, 0.16972052]
  - disk 5: [0.29396456, 0.29396456]
  - disk 6: [0.65681697, 0.37921345]
  - disk 7: [0.45078153, 0.44133547]
  - disk 8: [0.5, 0.65082841]
`;export{n as default};
