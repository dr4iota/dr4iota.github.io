const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-15-circle
title: Fifteen in a circle
game: disks
task: Fit the fifteen disks into the circle.
about: >-
  Sidney Kravitz found this circle in 1967, and ziifave and Peleg Michael both proved in 2026
  that no smaller one holds fifteen.
order: 15
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/15.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.22117253, count: 15, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.05551935, -0.77684607]
  - disk 2: [-0.37649003, -0.68178257]
  - disk 3: [0.53207194, -0.56874569]
  - disk 4: [0.15058285, -0.3448367]
  - disk 5: [-0.72166809, -0.29286067]
  - disk 6: [-0.28142653, -0.2497732]
  - disk 7: [0.75598094, -0.1872566]
  - disk 8: [0.37449184, 0.0366524]
  - disk 9: [-0.76475557, 0.14738089]
  - disk 10: [-0.32451401, 0.19046837]
  - disk 11: [0.70532857, 0.3302784]
  - disk 12: [0.08086584, 0.36748912]
  - disk 13: [-0.50153476, 0.59584822]
  - disk 14: [0.41170257, 0.66111513]
  - disk 15: [-0.09615491, 0.77286897]
`;export{n as default};
