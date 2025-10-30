const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-gen.mjs.
id: irregular-single-pinwheel
title: The pinwheel
game: irregular-single
task: Fill the square with the four pentagons, leaving no gap.
order: 10
click: 90
room:
  polygon: [[0, 0], [2, 0], [2, 2], [0, 2]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.001
pieces:
  pentagon:
    polygon: [[0, 0], [-0.5, -0.866025], [-1, -1], [1, -1], [0.866025, -0.5]]
    count: 4
goals: [{ in: room }]
solution:
  - pentagon 1: [1, 1]
  - pentagon 2: [1, 1, -90]
  - pentagon 3: [1, 1, 90]
  - pentagon 4: [1, 1, 180]
`;export{n as default};
