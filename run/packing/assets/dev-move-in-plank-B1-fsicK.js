const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-move-in-plank
title: The cut plank
game: move-in
stage: dev
task: >-
  Put the plank together again at the end of the passage. Each piece must be in its turn, and
  the right way up.
order: 40
room: { polygon: [[0, 0], [5, 0], [5, 1], [14.6, 1], [14.6, 4], [5, 4], [5, 5], [0, 5]] }
loading: { rect: [5, 5] }
margin: 0.012
pieces:
  one: { polygon: [[0, 0], [1, 0], [1, 3], [-1.6, 3]] }
  two: { polygon: [[0, 0], [3.1, 0], [1.5, 3], [1, 3]] }
  three: { polygon: [[0, 0], [1.05, 0], [2.05, 3], [-0.5, 3]] }
  four: { polygon: [[0, 0], [2.95, 0], [2.45, 3], [1.8, 3]] }
  five: { polygon: [[0, 0], [0.9, 0], [2.7, 3], [0, 3]] }
goals: [{ in: { rect: [9, 3], at: [5.6, 1] } }]
solution:
  - one: [2.8, 1]
  - one: [13.6, 1]
  - two: [0.95, 1]
  - two: [10.5, 1]
  - three: [1.725, 1]
  - three: [9.45, 1]
  - four: [1.025, 1]
  - four: [6.5, 1]
  - five: [1.15, 1]
  - five: [5.6, 1]
`;export{n as default};
