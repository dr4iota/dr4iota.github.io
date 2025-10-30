const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-half-disks-8
title: Eight in a box
game: half-circles
task: Fit the eight half circles into the box.
about: Iota's team obtained this solution in 2026 while developing the game.
order: 508
# Two rows, each 12 high, of one up and one down in turn, 16 apart: their centers are then 20
# apart, since 12² + 16² = 20².
room: { rect: [68, 24] }
loading: everywhere
margin: 0.034
pieces:
  half: { polygon: [[10, 0, 1], [-10, 0]], count: 8 }
goals: [{ in: room }]
solution:
  - half 1: [10, 0]
  - half 2: [26, 12, 180]
  - half 3: [42, 0]
  - half 4: [58, 12, 180]
  - half 5: [10, 12]
  - half 6: [26, 24, 180]
  - half 7: [42, 12]
  - half 8: [58, 24, 180]
`;export{n as default};
