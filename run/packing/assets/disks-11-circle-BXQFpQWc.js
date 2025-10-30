const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-11-circle
title: Eleven in a circle
game: disks
task: Fit the eleven disks into the circle.
about: >-
  Hans Melissen proved in 1994 that no smaller circle holds eleven.
order: 11
# From https://www.packomania.com/cci/cci11.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.2548547, count: 11, color: purple }
goals: [{ in: room }]
solution:
  - disk 1: [0, -0.7451453]
  - disk 2: [-0.47897017, -0.57081442]
  - disk 3: [0.2548547, -0.30372401]
  - disk 4: [-0.73382487, -0.12939312]
  - disk 5: [-0.22411546, -0.12939312]
  - disk 6: [0.73382487, -0.12939312]
  - disk 7: [0.16634459, 0.19824177]
  - disk 8: [-0.64531476, 0.37257265]
  - disk 9: [0.64531476, 0.37257265]
  - disk 10: [-0.2548547, 0.70020754]
  - disk 11: [0.2548547, 0.70020754]
`;export{n as default};
