const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-copies-gen.mjs: an exact cover of the
# lattice, checked against the room before it was written.
id: shapes-from-shapes-triangle-10
title: Eleven smaller triangles
game: shapes-from-shapes
task: Fill the triangle with the pieces, leaving no gap.
about: >-
  The triangle is cut into eleven smaller copies of itself, some turned upside down. Three
  of them, of sides 4, 3 and 2, cover 29 of its 100 unit triangles. The other eight cover
  71, which MathWorld gives as the largest area of a convex figure made of eight
  triangles.
order: 21
click: 60
room:
  polygon: [[0, 0], [10, 0], [5, 8.66025404]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.005
pieces:
  triangle-4: { polygon: [[0, 0], [4, 0], [2, 3.46410162]], count: 3 }
  triangle-3: { polygon: [[0, 0], [3, 0], [1.5, 2.59807621]], count: 4 }
  triangle-2: { polygon: [[0, 0], [2, 0], [1, 1.73205081]], count: 4 }
goals: [{ in: room }]
solution:
  - triangle-2 1: [0, 0]
  - triangle-2 2: [1, 1.73205081]
  - triangle-3 1: [2, 3.46410162]
  - triangle-3 2: [3.5, 6.06217783]
  - triangle-2 3: [2, 0, 60]
  - triangle-2 4: [3, 1.73205081, 60]
  - triangle-3 3: [5, 3.46410162, 60]
  - triangle-4 1: [2, 0]
  - triangle-4 2: [6, 0, 60]
  - triangle-3 4: [5, 3.46410162]
  - triangle-4 3: [6, 0]
`;export{e as default};
