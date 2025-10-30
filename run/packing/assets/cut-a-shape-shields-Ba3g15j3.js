const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: cut-a-shape-shields
title: Six shields
game: cut-a-shape
task: Fill the disk with the six pieces.
about: >-
  Each of their sides is a sixth of a circle as large as the disk. Two of them bulge out and one
  bulges in.
order: 17
click: 30
# After Haddley and Worsley, arXiv 1512.03794.
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  shield:
    polygon: [[0, 0, 0.267949], [1, 0, 0.267949], [0.5, 0.866025, -0.267949]]
    count: 6
    color: red
goals: [{ in: room }]
solution:
  - shield 1: [0, 0]
  - shield 2: [0, 0, 60]
  - shield 3: [0, 0, 120]
  - shield 4: [0, 0, 180]
  - shield 5: [0, 0, 240]
  - shield 6: [0, 0, 300]
`;export{e as default};
