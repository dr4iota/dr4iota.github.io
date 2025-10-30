const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-10-circle
title: Ten in a circle
game: disks
task: Fit the ten disks into the circle.
about: Udo Pirl proved in 1969 that no smaller circle holds ten.
order: 10
# From https://www.packomania.com/cci/cci10.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.26225892, count: 10, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.09515594, -0.7315786]
  - disk 2: [-0.41505562, -0.60991043]
  - disk 3: [0.19219186, -0.21611473]
  - disk 4: [-0.71546069, -0.1799386]
  - disk 5: [0.71546069, -0.1799386]
  - disk 6: [-0.15636988, 0.17583385]
  - disk 7: [-0.6542075, 0.34099039]
  - disk 8: [0.6542075, 0.34099039]
  - disk 9: [-0.26225892, 0.68955214]
  - disk 10: [0.26225892, 0.68955214]
`;export{n as default};
