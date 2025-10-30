const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-16-triangle
title: Sixteen in a triangle
game: disks-in-triangle
task: Fit the sixteen disks into the triangle.
about: >-
  Hans Melissen and P. C. Schuur found this triangle in 1995, the smallest known for sixteen
  disks. One of the disks has room to move.
order: 16
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirintri/16.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.07865574, count: 16, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.13623575, 0.07865575]
  - disk 2: [0.39182975, 0.07865575]
  - disk 3: [0.54914125, 0.07865575]
  - disk 4: [0.70645275, 0.07865575]
  - disk 5: [0.86376425, 0.07865575]
  - disk 6: [0.26403275, 0.17038816]
  - disk 7: [0.7851085, 0.2148915]
  - disk 8: [0.40737385, 0.2351974]
  - disk 9: [0.56468535, 0.2351974]
  - disk 10: [0.27957685, 0.32692981]
  - disk 11: [0.68515195, 0.33636412]
  - disk 12: [0.50741656, 0.38308101]
  - disk 13: [0.3582326, 0.46316557]
  - disk 14: [0.62993185, 0.48366534]
  - disk 15: [0.48816445, 0.55184827]
  - disk 16: [0.5, 0.7087139]
`;export{n as default};
