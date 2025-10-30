const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-13-circle
title: Thirteen in a circle
game: disks
task: Fit the thirteen disks into the circle.
about: >-
  Ferenc Fodor proved in 2003 that no smaller circle holds thirteen.
order: 13
# From https://www.packomania.com/cci/cci13.html
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.23606798, count: 13, color: green }
goals: [{ in: room }]
solution:
  - disk 1: [-0.23606798, -0.72654253]
  - disk 2: [0.23606798, -0.72654253]
  - disk 3: [-0.61803399, -0.44902798]
  - disk 4: [0.61803399, -0.44902798]
  - disk 5: [-0.23606798, -0.17151343]
  - disk 6: [0.23606798, -0.17151343]
  - disk 7: [-0.76393202, 0]
  - disk 8: [0.76393202, 0]
  - disk 9: [-0.09016994, 0.27751455]
  - disk 10: [0.38196601, 0.27751455]
  - disk 11: [-0.61803399, 0.44902798]
  - disk 12: [-0.23606798, 0.72654253]
  - disk 13: [0.23606798, 0.72654253]
`;export{n as default};
