const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-10-square
title: Ten in a square
game: disks-in-square
task: Fit the ten disks into the square.
about: C. de Groot, R. Peikert and D. Würtz proved in 1990 that no smaller square holds ten.
order: 10
# From https://www.packomania.com/csq/csq10.html
room: { rect: [1, 1] }
loading: everywhere
margin: 0.0005
pieces:
  disk: { disk: 0.14820432, count: 10, color: blue }
goals: [{ in: room }]
solution:
  - disk 1: [0.14820432, 0.14820432]
  - disk 2: [0.54731139, 0.14820432]
  - disk 3: [0.84372003, 0.14820432]
  - disk 4: [0.34775786, 0.36737657]
  - disk 5: [0.85179568, 0.44450294]
  - disk 6: [0.57690879, 0.55538703]
  - disk 7: [0.14820432, 0.58654881]
  - disk 8: [0.85179568, 0.74091158]
  - disk 9: [0.28050014, 0.85179568]
  - disk 10: [0.57690879, 0.85179568]
`;export{n as default};
