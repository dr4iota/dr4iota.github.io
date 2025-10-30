const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: disks-6-triangle
title: Six in a triangle
game: disks-in-triangle
click: 0
task: Fit the six disks into the triangle.
about: >-
  Helmut Groemer in 1960 and Norman Oler in 1961 proved that no smaller triangle holds six.
order: 6
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.13397373, count: 6, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.36602527, 0.36602606]
  - disk 2: [0.76795049, 0.13397374]
  - disk 3: [0.23205002, 0.13397482]
  - disk 4: [0.4999992, 0.13397423]
  - disk 5: [0.63397569, 0.36602336]
  - disk 6: [0.50000272, 0.59807323]
`;export{n as default};
