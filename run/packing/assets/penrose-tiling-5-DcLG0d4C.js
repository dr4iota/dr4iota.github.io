const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-penrose-gen.mjs.
id: penrose-tiling-5
title: 4 thick, 1 thin rhomb
game: penrose-tiling
task: Fill the shape with thick and thin rhombs, leaving no gap.
order: 5
click: 36
room:
  polygon: [[-1.5, -3.440955], [-1.809017, -4.392011], [-2.618034, -4.979797],
    [-1.618034, -4.979797], [-0.809017, -5.567582], [0, -4.979797],
    [0.309017, -4.02874], [-0.5, -3.440955], [-0.809017, -2.489898],
    [-1.809017, -2.489898]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.001539
pieces:
  thick: { polygon: [[0, 0], [1, 0], [1.309017, 0.951057], [0.309017, 0.951057]], count: 4 }
  thin: { polygon: [[0, 0], [1, 0], [1.809017, 0.587785], [0.809017, 0.587785]] }
goals: [{ in: room }]
solution:
  - thick 1: [-1.618034, -4.979797, -36]
  - thin: [-2.618034, -4.979797]
  - thick 2: [0, -4.979797, 72]
  - thick 3: [-1.809017, -4.392011]
  - thick 4: [-1.809017, -2.489898, -72]
`;export{n as default};
