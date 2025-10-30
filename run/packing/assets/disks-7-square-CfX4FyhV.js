const s=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-7-square
title: Seven in a square
game: disks-in-square
task: Fit the seven disks into the square.
about: >-
  J. Schaer proved in 1964 that no smaller square holds seven. One of the disks has room to
  move.
order: 7
# From https://www.packomania.com/csq/csq7.html
room: { rect: [1, 1] }
loading: everywhere
margin: 0.0005
pieces:
  disk: { disk: 0.17445763, count: 7, color: teal }
goals: [{ in: room }]
solution:
  - disk 1: [0.47662711, 0.17445763]
  - disk 2: [0.82554237, 0.17445763]
  - disk 3: [0.17445763, 0.34891526]
  - disk 4: [0.47662711, 0.52337289]
  - disk 5: [0.82554237, 0.52337289]
  - disk 6: [0.2, 0.8]
  - disk 7: [0.65108474, 0.82554237]
`;export{s as default};
