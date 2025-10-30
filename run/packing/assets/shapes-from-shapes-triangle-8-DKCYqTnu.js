const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rep-gen.mjs.
id: shapes-from-shapes-triangle-8
title: 1 large, 12 small triangles
game: shapes-from-shapes
task: Fill the triangle with the pieces, leaving no gap.
about: >-
  Halve the triangle into four, and the middle one is turned upside down. The pieces can then be
  halved again, and again, without end.
order: 16
click: 60
room:
  polygon: [[0, 0], [8, 0], [4, 6.928203]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.004
pieces:
  triangle-4: { polygon: [[4, 0], [6, 3.464102], [2, 3.464102]] }
  triangle-2: { polygon: [[0, 0], [2, 0], [1, 1.732051]], count: 12 }
goals: [{ in: room }]
solution:
  - triangle-4: [0, 0]
  - triangle-2 1: [0, 0]
  - triangle-2 2: [2, 0]
  - triangle-2 3: [1, 1.732051]
  - triangle-2 4: [2, 0, 60]
  - triangle-2 5: [4, 0]
  - triangle-2 6: [6, 0]
  - triangle-2 7: [5, 1.732051]
  - triangle-2 8: [6, 0, 60]
  - triangle-2 9: [2, 3.464102]
  - triangle-2 10: [4, 3.464102]
  - triangle-2 11: [3, 5.196152]
  - triangle-2 12: [4, 3.464102, 60]
`;export{n as default};
