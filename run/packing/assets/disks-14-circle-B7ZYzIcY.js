const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-14-circle
title: Fourteen in a circle
game: disks
task: Fit the fourteen disks into the circle.
about: >-
  Michael Goldberg found this circle in 1971, and Ferenc Fodor proved in 2003 that no smaller
  one holds fourteen.
order: 14
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/14.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.23103072, count: 14, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.23074747, -0.7335321]
  - disk 2: [-0.23131396, -0.73335366]
  - disk 3: [0.6094948, -0.46886014]
  - disk 4: [-0.60985675, -0.46838925]
  - disk 5: [-0.00012871, -0.33328595]
  - disk 6: [0.76817686, -0.0349007]
  - disk 7: [-0.76820358, -0.03430738]
  - disk 8: [0.30837138, 0.01070312]
  - disk 9: [-0.30836302, 0.0109413]
  - disk 10: [0.00013707, 0.35493038]
  - disk 11: [0.64949962, 0.41166004]
  - disk 12: [-0.64918147, 0.41216157]
  - disk 13: [0.29631289, 0.70958609]
  - disk 14: [-0.29576474, 0.70981474]
`;export{n as default};
