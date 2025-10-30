const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: cut-a-shape-pythagoras-2
title: Six triangles, a pentagon
game: cut-a-shape
task: Fill the square with six triangles and a pentagon.
about: >-
  The square of side 3 + 4 = 7 has area 49. Four triangles of area 6 use 24 of it, and the
  tilted square left has area 25, the square on the hypotenuse. Since 25 is 9 + 16, the squares
  on the two legs add up to it. Zhao Shuang drew this diagram in the 3rd century, in his
  commentary on the Zhoubi Suanjing. Liu Hui gave another proof of the theorem in 263.
order: 18
click: 0
room:
  polygon: [[0, 0], [7, 0], [7, 7], [0, 7]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0035
pieces:
  triangle: { polygon: [[0, 0], [4, 0], [0, 3]], count: 6, flip: true }
  pentagon: { polygon: [[0, 0], [1.12, 3.84], [0.16, 4.12], [1, 7], [-3, 4]] }
goals: [{ in: room }]
solution:
  - triangle 1: [0, 0, -90, over]
  - triangle 2: [7, 0, 0, over]
  - triangle 3: [7, 7, 90, over]
  - triangle 4: [0, 7, -180, over]
  - triangle 5: [4.12, 3.84, -106.260205]
  - triangle 6: [3.16, 4.12, -16.260205]
  - pentagon: [3, 0]
`;export{e as default};
