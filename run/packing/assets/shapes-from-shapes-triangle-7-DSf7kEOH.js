const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-copies-gen.mjs: an exact cover of the
# lattice, checked against the room before it was written.
id: shapes-from-shapes-triangle-7
title: Nine smaller triangles
game: shapes-from-shapes
task: Fill the triangle with the pieces, leaving no gap.
about: >-
  The triangle is cut into nine smaller copies of itself, some turned upside down. Two of
  them, of sides 3 and 2, cover 13 of its 49 unit triangles. The other seven cover 36,
  which MathWorld gives as the largest area of a convex figure made of seven triangles.
order: 20
click: 60
room:
  polygon: [[0, 0], [7, 0], [3.5, 6.06217783]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0035
pieces:
  triangle-4: { polygon: [[0, 0], [4, 0], [2, 3.46410162]] }
  triangle-3: { polygon: [[0, 0], [3, 0], [1.5, 2.59807621]], count: 2 }
  triangle-2: { polygon: [[0, 0], [2, 0], [1, 1.73205081]], count: 3 }
  triangle-1: { polygon: [[0, 0], [1, 0], [0.5, 0.8660254]], count: 3 }
goals: [{ in: room }]
solution:
  - triangle-2 1: [0, 0]
  - triangle-1 1: [1, 1.73205081]
  - triangle-4: [1.5, 2.59807621]
  - triangle-2 2: [2, 0, 60]
  - triangle-1 2: [2, 1.73205081]
  - triangle-2 3: [2, 0]
  - triangle-3 1: [4, 0, 60]
  - triangle-3 2: [4, 0]
  - triangle-1 3: [2, 1.73205081, 60]
`;export{e as default};
