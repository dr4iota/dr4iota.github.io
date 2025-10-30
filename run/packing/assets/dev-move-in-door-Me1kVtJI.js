const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-move-in-door
title: Through the door
game: move-in
stage: dev
task: Slide all the pieces through the door. The bar has to be turned.
order: 10
room: { rect: [100, 130] }
pieces:
  post: { rect: [34, 8], places: [[0, 55], [66, 55]], fixed: true }
  square: { rect: [27, 27], places: [[5, 25], [68, 25]] }
  bar: { rect: [56, 18], places: [[5, 3]] }
  disk: { disk: 12, places: [[80, 13], [50, 38]] }
goals: [{ in: { rect: [100, 67], at: [0, 63] } }]
solution:
  - disk 2: [50, 80]
  - disk 2: [13, 117]
  - square 2: [36.5, 25]
  - square 2: [36.5, 80]
  - square 2: [72, 102]
  - disk 1: [50, 30]
  - disk 1: [50, 80]
  - disk 1: [13, 92]
  - square 1: [36.5, 25]
  - square 1: [36.5, 75]
  - square 1: [72, 74]
  - bar: [59, 3, 90]
  - bar: [59, 66, 90]
`;export{e as default};
