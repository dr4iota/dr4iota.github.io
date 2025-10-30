const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-penrose-gen.mjs.
id: penrose-tiling-8
title: 6 thick, 2 thin rhombs
game: penrose-tiling
task: Fill the shape with thick and thin rhombs, leaving no gap.
order: 8
click: 36
room:
  polygon: [[5.045085, -4.392011], [4.736068, -3.440955], [5.045085, -2.489898],
    [4.236068, -1.902113], [3.427051, -2.489898], [2.427051, -2.489898],
    [2.118034, -3.440955], [2.927051, -4.02874], [3.236068, -4.979797],
    [4.236068, -4.979797], [5.045085, -5.567582], [5.854102, -4.979797]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.001868
pieces:
  thick: { polygon: [[0, 0], [1, 0], [1.309017, 0.951057], [0.309017, 0.951057]], count: 6 }
  thin: { polygon: [[0, 0], [1, 0], [1.809017, 0.587785], [0.809017, 0.587785]], count: 2 }
goals: [{ in: room }]
solution:
  - thick 1: [4.236068, -4.979797, -36]
  - thick 2: [2.927051, -4.02874, -72]
  - thick 3: [4.236068, -4.979797, 36]
  - thick 4: [2.927051, -4.02874]
  - thick 5: [2.927051, -4.02874, 72]
  - thin 1: [3.927051, -4.02874, 36]
  - thin 2: [2.427051, -2.489898, -36]
  - thick 6: [3.427051, -2.489898, -36]
ways:
  - { thick 1: [4.236068, -4.979797, -36], thick 2: [2.927051, -4.02874, -72],
      thick 3: [4.236068, -4.979797, 36], thin 1: [2.118034, -3.440955, -36],
      thick 4: [3.118034, -3.440955, -36], thick 5: [2.118034, -3.440955],
      thin 2: [3.118034, -3.440955, 36], thick 6: [4.736068, -3.440955, 72] }
  - { thick 1: [4.236068, -4.979797, -36], thick 2: [2.927051, -4.02874, -72],
      thick 3: [4.236068, -4.979797, 36], thin 1: [2.118034, -3.440955, -36],
      thin 2: [3.927051, -4.02874, 36], thick 4: [3.927051, -4.02874, 72],
      thick 5: [2.118034, -3.440955], thick 6: [3.427051, -2.489898, -36] }
`;export{n as default};
