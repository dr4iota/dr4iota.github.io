const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rep-gen.mjs.
id: shapes-from-shapes-triangle-8-fractal
title: 1 large, 3 medium, 36 small
game: shapes-from-shapes
task: Fill the triangle with the pieces, leaving no gap.
about: >-
  Halve the triangle into four, and the middle one is turned upside down. The pieces can then be
  halved again, and again, without end.
order: 19
click: 60
room:
  polygon: [[0, 0], [8, 0], [4, 6.928203]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.004
pieces:
  triangle-4: { polygon: [[4, 0], [6, 3.464102], [2, 3.464102]] }
  triangle-2: { polygon: [[2, 0], [3, 1.732051], [1, 1.732051]], count: 3 }
  triangle-1: { polygon: [[1, 0], [1.5, 0.866025], [0.5, 0.866025]], count: 36 }
goals: [{ in: room }]
solution:
  - triangle-4: [0, 0]
  - triangle-2 1: [0, 0]
  - triangle-1 1: [0, 0]
  - triangle-1 2: [0.5, -0.866025, 60]
  - triangle-1 3: [1.5, -0.866025, 60]
  - triangle-1 4: [1, 0, 60]
  - triangle-1 5: [2, 0]
  - triangle-1 6: [2.5, -0.866025, 60]
  - triangle-1 7: [3.5, -0.866025, 60]
  - triangle-1 8: [3, 0, 60]
  - triangle-1 9: [1, 1.732051]
  - triangle-1 10: [1.5, 0.866025, 60]
  - triangle-1 11: [2.5, 0.866025, 60]
  - triangle-1 12: [2, 1.732051, 60]
  - triangle-2 2: [4, 0]
  - triangle-1 13: [4, 0]
  - triangle-1 14: [4.5, -0.866025, 60]
  - triangle-1 15: [5.5, -0.866025, 60]
  - triangle-1 16: [5, 0, 60]
  - triangle-1 17: [6, 0]
  - triangle-1 18: [6.5, -0.866025, 60]
  - triangle-1 19: [7.5, -0.866025, 60]
  - triangle-1 20: [7, 0, 60]
  - triangle-1 21: [5, 1.732051]
  - triangle-1 22: [5.5, 0.866025, 60]
  - triangle-1 23: [6.5, 0.866025, 60]
  - triangle-1 24: [6, 1.732051, 60]
  - triangle-2 3: [2, 3.464102]
  - triangle-1 25: [2, 3.464102]
  - triangle-1 26: [2.5, 2.598076, 60]
  - triangle-1 27: [3.5, 2.598076, 60]
  - triangle-1 28: [3, 3.464102, 60]
  - triangle-1 29: [4, 3.464102]
  - triangle-1 30: [4.5, 2.598076, 60]
  - triangle-1 31: [5.5, 2.598076, 60]
  - triangle-1 32: [5, 3.464102, 60]
  - triangle-1 33: [3, 5.196152]
  - triangle-1 34: [3.5, 4.330127, 60]
  - triangle-1 35: [4.5, 4.330127, 60]
  - triangle-1 36: [4, 5.196152, 60]
`;export{n as default};
