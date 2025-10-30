const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-move-in-jar
title: Seven in the jar
game: move-in
stage: dev
task: Slide all seven disks through the neck of the jar.
about: >-
  No round jar that is any smaller holds seven of them, and one that holds seven has just enough
  room for the six around the one in the middle.
order: 30
room:
  polygon: [[4.3, 6.3], [6.4, 6.3], [6.4, 8.7], [0, 8.7], [0, 6.3],
    [2.1, 6.3], [2.1, 5.7911, 0.8279], [3.2, 0, 0.8279], [4.3, 5.7911]]
view: { upright: true }
loading: { rect: [6.4, 2.4], at: [0, 6.3] }
margin: 0.01
pieces:
  disk: { disk: 1, count: 7, color: orange }
goals: [{ in: { disk: 3, at: [3.2, 3] } }]
solution:
  - disk 1: [3.2, 7.5]
  - disk 1: [3.2, 5]
  - disk 1: [3.2, 3]
  - disk 1: [3.2, 1]
  - disk 2: [3.2, 7.5]
  - disk 2: [3.2, 5]
  - disk 2: [3.2, 3]
  - disk 2: [4.9321, 2]
  - disk 3: [3.2, 7.5]
  - disk 3: [3.2, 5]
  - disk 3: [3.2, 3]
  - disk 3: [1.4679, 2]
  - disk 4: [3.2, 7.5]
  - disk 4: [3.2, 5]
  - disk 4: [3.2, 3]
  - disk 5: [3.2, 7.5]
  - disk 5: [3.2, 5]
  - disk 5: [4.9321, 4]
  - disk 6: [3.2, 7.5]
  - disk 6: [3.2, 5]
  - disk 6: [1.4679, 4]
  - disk 7: [3.2, 7.5]
  - disk 7: [3.2, 5]
`;export{n as default};
