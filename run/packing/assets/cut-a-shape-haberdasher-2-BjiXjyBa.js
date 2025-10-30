const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-dissection-gen.mjs.
id: cut-a-shape-haberdasher-2
title: Dudeney's square
game: cut-a-shape
task: The same four pieces fill a square.
about: >-
  Henry Ernest Dudeney's Haberdasher's Puzzle, from 1902. The same four pieces make a triangle
  with equal sides and a square. Only in 2024 was it proven that three pieces cannot do it.
  Whether they can if some are turned over is still not known.
order: 13
room:
  polygon: [[0, 0], [1.316074, 0], [1.316074, 1.316074], [0, 1.316074]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.000658
pieces:
  left: { polygon: [[0, 0], [0.334951, 0.383281], [0.334951, 0.94637], [-0.323086, 0.94637]] }
  top: { polygon: [[0, 0], [0.658037, 0], [0.658037, 0.752986], [-0.323086, 0.94637]] }
  right: { polygon: [[0, 0], [0.323086, 0.369704], [-0.658037, 0.563088], [-0.658037, 0]] }
  wedge: { polygon: [[0, 0], [0.658037, 0.752986], [0, 0.752986]] }
goals: [{ in: room }]
solution:
  - left: [0.334951, 0.94637, -180]
  - top: [0.658037, 0]
  - wedge: [0, 0.563088]
  - right: [0.658037, 1.316074, 180]
`;export{e as default};
