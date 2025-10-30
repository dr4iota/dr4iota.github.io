const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-copies-gen.mjs: an exact cover of the
# lattice, checked against the room before it was written.
id: shapes-from-shapes-triangle-23
title: Fourteen smaller triangles
game: shapes-from-shapes
task: Fill the triangle with the pieces, leaving no gap.
about: >-
  The triangle is cut into fourteen smaller copies of itself, some turned upside down.
  Three of them, of sides 4, 3 and 3, cover 34 of its 529 unit triangles. The other eleven
  cover 495, which MathWorld gives as the largest area of a convex figure made of eleven
  triangles.
order: 22
click: 60
room:
  polygon: [[0, 0], [23, 0], [11.5, 19.91858429]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0115
pieces:
  triangle-11: { polygon: [[0, 0], [11, 0], [5.5, 9.52627944]] }
  triangle-9: { polygon: [[0, 0], [9, 0], [4.5, 7.79422863]] }
  triangle-8: { polygon: [[0, 0], [8, 0], [4, 6.92820323]], count: 2 }
  triangle-6: { polygon: [[0, 0], [6, 0], [3, 5.19615242]], count: 3 }
  triangle-4: { polygon: [[0, 0], [4, 0], [2, 3.46410162]], count: 4 }
  triangle-3: { polygon: [[0, 0], [3, 0], [1.5, 2.59807621]], count: 3 }
goals: [{ in: room }]
solution:
  - triangle-4 1: [0, 0]
  - triangle-4 2: [2, 3.46410162]
  - triangle-6 1: [4, 6.92820323]
  - triangle-9: [7, 12.12435565]
  - triangle-4 3: [4, 0, 60]
  - triangle-4 4: [6, 3.46410162, 60]
  - triangle-6 2: [10, 6.92820323, 60]
  - triangle-8 1: [4, 0]
  - triangle-8 2: [12, 0, 60]
  - triangle-6 3: [10, 6.92820323]
  - triangle-3 1: [14.5, 9.52627944, 60]
  - triangle-3 2: [14.5, 9.52627944]
  - triangle-3 3: [16, 6.92820323, 60]
  - triangle-11: [12, 0]
`;export{e as default};
