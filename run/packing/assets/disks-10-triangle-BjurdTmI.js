const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-convex-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-convex-pack.mjs, checked against the room before it
# was written.
id: disks-10-triangle
title: Ten in a triangle
game: disks-in-triangle
click: 0
task: Fit the ten disks into the triangle.
about: >-
  Helmut Groemer in 1960 and Norman Oler in 1961 proved that no smaller triangle holds ten.
order: 10
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.10566202, count: 10, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.39433605, 0.10566204]
  - disk 2: [0.60566196, 0.10566214]
  - disk 3: [0.28867417, 0.28867422]
  - disk 4: [0.81698671, 0.10566202]
  - disk 5: [0.60566251, 0.47168825]
  - disk 6: [0.39433686, 0.47168585]
  - disk 7: [0.49999889, 0.28867357]
  - disk 8: [0.71132547, 0.28867459]
  - disk 9: [0.183012, 0.10566202]
  - disk 10: [0.49999996, 0.6547009]
`;export{n as default};
