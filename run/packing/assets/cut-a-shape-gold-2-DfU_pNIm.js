const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-rep-gen.mjs.
id: cut-a-shape-gold-2
title: Golden triangle, 2 gnomons
game: cut-a-shape
task: Fill the golden triangle with the gnomons and the smaller triangle.
about: >-
  A golden triangle is cut into a golden gnomon and a smaller golden triangle, which is cut the
  same way, so the pieces shrink without end.
order: 10
click: 18
room:
  polygon: [[0, 1.538842], [-0.5, 0], [0.5, 0]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.000769
pieces:
  gnomon-0: { polygon: [[0, 1.538842], [-0.5, 0], [0.309017, 0.587785]] }
  gnomon-1: { polygon: [[-0.5, 0], [0.5, 0], [0, 0.363271]] }
  golden-2: { polygon: [[0.5, 0], [0.309017, 0.587785], [0, 0.363271]] }
goals: [{ in: room }]
solution:
  - gnomon-0: [0, 0]
  - gnomon-1: [0, 0]
  - golden-2: [0, 0]
`;export{n as default};
