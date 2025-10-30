const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: cut-a-shape-haberdasher-1
title: Dudeney's triangle
game: cut-a-shape
task: Fill the triangle with the four pieces.
about: >-
  Henry Ernest Dudeney's Haberdasher's Puzzle, from 1902. The same four pieces make a triangle
  with equal sides and a square. Only in 2024 was it proven that three pieces cannot do it.
  Whether they can if some are turned over is still not known.
order: 12
room:
  polygon: [[0, 0], [2, 0], [1, 1.732051]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.001
pieces:
  left: { polygon: [[0, 0], [0.509015, 0], [0.933013, 0.370533], [0.5, 0.866025]] }
  top: { polygon: [[0, 0], [0.433013, -0.495492], [1, 0], [0.5, 0.866025]] }
  right: { polygon: [[0, 0], [0.490985, 0], [-0.009015, 0.866025], [-0.433013, 0.495492]] }
  wedge: { polygon: [[0, 0], [1, 0], [0.566987, 0.495492]] }
goals: [{ in: room }]
solution:
  - left: [0, 0]
  - wedge: [0.509015, 0]
  - right: [1.509015, 0]
  - top: [0.5, 0.866025]
`;export{e as default};
