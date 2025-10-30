const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: disks-3-triangle
title: Three in a triangle
game: disks-in-triangle
click: 0
task: Fit the three disks into the triangle.
about: >-
  Helmut Groemer in 1960 and Norman Oler in 1961 proved that no smaller triangle holds three.
order: 3
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.18301148, count: 3, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.49999738, 0.49999789]
  - disk 2: [0.68301449, 0.18301149]
  - disk 3: [0.3169855, 0.18301177]
`;export{n as default};
