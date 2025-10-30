const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: disks-7-triangle
title: Seven in a triangle
game: disks-in-triangle
click: 0
task: Fit the seven disks into the triangle.
about: >-
  Hans Melissen proved in 1993 that no smaller triangle holds seven, and Iota's team obtained
  this solution while developing the game.
order: 7
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.11200406, count: 7, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.38799977, 0.22401127]
  - disk 2: [0.80600315, 0.11200427]
  - disk 3: [0.19400285, 0.11200752]
  - disk 4: [0.58199501, 0.11200425]
  - disk 5: [0.61333711, 0.44447285]
  - disk 6: [0.5, 0.64201728]
  - disk 7: [0.38799754, 0.44801963]
`;export{n as default};
