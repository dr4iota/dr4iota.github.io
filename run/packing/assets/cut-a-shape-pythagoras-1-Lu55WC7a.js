const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: cut-a-shape-pythagoras-1
title: Two squares in one
game: cut-a-shape
task: Fill the large square with the small one and the four quarters.
about: >-
  Henry Perigal published these cuts in 1872, some forty years after he had found them. They
  show the theorem of Pythagoras: the squares on the two short sides of a right triangle make
  the one on its longest side.
order: 14
room:
  polygon: [[0, 0], [2, 0], [2, 2], [0, 2]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.001
pieces:
  quarter: { polygon: [[0, 0], [1, 0], [0.316987, 1.183013], [0, 1]], count: 4 }
  square: { polygon: [[0, 0], [1, 0], [1, 1], [0, 1]] }
goals: [{ in: room }]
solution:
  - quarter 1: [0, 0]
  - quarter 2: [2, 0, 90]
  - square: [0.816987, 0.316987, 30]
  - quarter 3: [2, 2, 180]
  - quarter 4: [0, 2, -90]
`;export{e as default};
