const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-move-in-corner
title: Around the corner
game: move-in
stage: dev
task: Take all three pieces around the corner, to the end. The L has to be turned.
order: 20
room: { polygon: [[0, 0], [100, 0], [100, 100], [66, 100], [66, 34], [0, 34]] }
pieces:
  ell:
    polygon: [[0, 0], [44, 0], [44, 12], [12, 12], [12, 29], [0, 29]]
    places: [[2, 2]]
  square: { rect: [14, 14], places: [[22, 17]] }
  disk: { disk: 7, places: [[58, 12]] }
goals: [{ in: { rect: [34, 62], at: [66, 38] } }]
solution:
  - disk: [83, 17]
  - disk: [74, 92]
  - square: [45, 17]
  - square: [76, 17]
  - square: [84, 84]
  - ell: [40, 2]
  - ell: [98, 6, 90]
  - ell: [98, 40, 90]
`;export{e as default};
