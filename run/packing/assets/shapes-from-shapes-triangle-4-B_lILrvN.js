const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rep-gen.mjs.
id: shapes-from-shapes-triangle-4
title: 3 large, 4 small triangles
game: shapes-from-shapes
task: Fill the triangle with the pieces, leaving no gap.
about: >-
  Halve the triangle into four, and the middle one is turned upside down. The pieces can then be
  halved again, and again, without end.
order: 12
click: 60
room:
  polygon: [[0, 0], [4, 0], [2, 3.464102]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.002
pieces:
  triangle-2: { polygon: [[0, 0], [2, 0], [1, 1.732051]], count: 3 }
  triangle-1: { polygon: [[2, 0], [2.5, 0.866025], [1.5, 0.866025]], count: 4 }
goals: [{ in: room }]
solution:
  - triangle-2 1: [0, 0]
  - triangle-2 2: [2, 0]
  - triangle-2 3: [1, 1.732051]
  - triangle-1 1: [0, 0]
  - triangle-1 2: [0.5, 0.866025]
  - triangle-1 3: [-0.5, 0.866025]
  - triangle-1 4: [1.5, -0.866025, 60]
`;export{n as default};
