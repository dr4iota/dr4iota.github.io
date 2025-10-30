const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-7-hexagon
title: Seven in a hexagon
game: disks-in-polygon
task: Fit the seven disks into the hexagon.
about: >-
  Helmut Groemer in 1960 and Norman Oler in 1961 proved that no smaller hexagon holds seven.
order: 207
# They just fit in a hexagon whose sides are 1 + √3 from its center.
room:
  polygon:
    - [3.15470054, 0]
    - [1.57735027, 2.73205081]
    - [-1.57735027, 2.73205081]
    - [-3.15470054, 0]
    - [-1.57735027, -2.73205081]
    - [1.57735027, -2.73205081]
loading: everywhere
margin: 0.0031547
pieces:
  disk: { disk: 1, count: 7 }
goals: [{ in: room }]
# Toward the corners, 2 from the center.
solution:
  - disk 1: [0, 0]
  - disk 2: [2, 0]
  - disk 3: [1, 1.73205081]
  - disk 4: [-1, 1.73205081]
  - disk 5: [-2, 0]
  - disk 6: [-1, -1.73205081]
  - disk 7: [1, -1.73205081]
`;export{n as default};
