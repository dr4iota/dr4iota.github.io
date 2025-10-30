const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-20-circle
title: Twenty in a circle
game: disks
task: Fit the twenty disks into the circle.
about: >-
  Michael Goldberg found this circle in 1971, the smallest known for twenty disks. One of the
  disks has room to move.
order: 20
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/20.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.19522401, count: 20, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.19497477, -0.78080038]
  - disk 2: [0.19547323, -0.78067574]
  - disk 3: [-0.53952888, -0.59713732]
  - disk 4: [0.53991002, -0.59679273]
  - disk 5: [-0.19509941, -0.39035238]
  - disk 6: [0.19534859, -0.39022774]
  - disk 7: [-0.75708668, -0.27291785]
  - disk 8: [0.75726077, -0.27243443]
  - disk 9: [-0.42195834, -0.07257151]
  - disk 10: [0.42200459, -0.07230209]
  - disk 11: [-0.00025624, -0.00025624]
  - disk 12: [-0.79643859, 0.11554204]
  - disk 13: [0.79636466, 0.1160505]
  - disk 14: [-0.30089601, 0.29863405]
  - disk 15: [0.30070528, 0.2988261]
  - disk 16: [-0.64832182, 0.47680521]
  - disk 17: [0.64801727, 0.47721904]
  - disk 18: [-0.00017483, 0.54766504]
  - disk 19: [-0.34760064, 0.7258362]
  - disk 20: [0.34713716, 0.72605798]
`;export{n as default};
