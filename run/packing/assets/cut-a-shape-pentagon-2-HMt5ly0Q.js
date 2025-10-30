const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rep-gen.mjs.
id: cut-a-shape-pentagon-2
title: Pentagon, 21 pieces
game: cut-a-shape
task: Fill the pentagon with the pieces, leaving no gap.
about: >-
  The pentagram cuts a regular pentagon into five golden triangles at the points, five gnomons
  on the sides and a smaller pentagon, which is cut the same way, and so on.
order: 21
click: 36
room:
  polygon: [[0, 1], [-0.951057, 0.309017], [-0.587785, -0.809017], [0.587785, -0.809017],
    [0.951057, 0.309017]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.000951
pieces:
  point-0: { polygon: [[-0.224514, 0.309017], [0.224514, 0.309017], [0, 1]], count: 5 }
  gnomon-0: { polygon: [[0, 1], [-0.951057, 0.309017], [-0.224514, 0.309017]], count: 5 }
  point-1: { polygon: [[-0.138757, 0.045085], [0, 0.145898], [-0.224514, 0.309017]], count: 5 }
  gnomon-1:
    polygon: [[-0.224514, 0.309017], [-0.363271, -0.118034], [-0.138757, 0.045085]]
    count: 5
  pentagon-2:
    polygon: [[-0.138757, 0.045085], [-0.085757, -0.118034], [0.085757, -0.118034],
      [0.138757, 0.045085], [0, 0.145898]]
goals: [{ in: room }]
solution:
  - point-0 1: [0, 0]
  - point-0 2: [0, 0, 72]
  - point-0 3: [0, 0, 144]
  - point-0 4: [0, 0, 216]
  - point-0 5: [0, 0, 288]
  - gnomon-0 1: [0, 0]
  - gnomon-0 2: [0, 0, 72]
  - gnomon-0 3: [0, 0, 144]
  - gnomon-0 4: [0, 0, 216]
  - gnomon-0 5: [0, 0, 288]
  - point-1 1: [0, 0]
  - point-1 2: [0, 0, 72]
  - point-1 3: [0, 0, 144]
  - point-1 4: [0, 0, 216]
  - point-1 5: [0, 0, 288]
  - gnomon-1 1: [0, 0]
  - gnomon-1 2: [0, 0, 72]
  - gnomon-1 3: [0, 0, 144]
  - gnomon-1 4: [0, 0, 216]
  - gnomon-1 5: [0, 0, 288]
  - pentagon-2: [0, 0]
`;export{n as default};
