const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: cut-a-shape-half-shields
title: Twelve half shields
game: cut-a-shape
task: Fill the disk with the twelve pieces. Six of them have to be turned over.
about: >-
  Can a disk be cut into equal pieces that do not all touch its middle? This is how it can be
  done. Whether the middle can lie inside one of the pieces is not known.
order: 20
click: 30
# After Haddley and Worsley, arXiv 1512.03794. That the question of the middle is open:
# arXiv 1910.03836.
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon: [[0, 0, 0.267949], [1, 0], [0.366025, 0.366025, -0.131652]]
    count: 12
    flip: true
    color: blue
goals: [{ in: room }]
solution:
  - half 1: [0, 0]
  - half 2: [0, 0, 60]
  - half 3: [0, 0, 120]
  - half 4: [0, 0, 180]
  - half 5: [0, 0, 240]
  - half 6: [0, 0, 300]
  - half 7: [0.5, 0.866025, 120, over]
  - half 8: [-0.5, 0.866025, 180, over]
  - half 9: [-1, 0, 240, over]
  - half 10: [-0.5, -0.866025, 300, over]
  - half 11: [0.5, -0.866025, 0, over]
  - half 12: [1, 0, 60, over]
`;export{e as default};
