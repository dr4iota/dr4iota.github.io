const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-push-scoop
title: The scoop
game: push
stage: dev
task: >-
  Bring the ball through the gap and to its place. The finger cannot take it, but the scoop can.
order: 10
room: { rect: [100, 130] }
pieces:
  scoop:
    polygon: [[17, 0, 1], [-17, 0], [-11, 0, -1], [11, 0]]
    places: [[21, 22]]
    color: orange
  ball: { disk: 10, places: [[66, 32]], held: false, color: blue }
  # The gap is 38 wide.
  left: { rect: [34, 14], round: 6, places: [[-4, 58]], fixed: true }
  right: { rect: [36, 14], round: 6, places: [[68, 58]], fixed: true }
goals: [{ in: { disk: 13, at: [84, 110] }, pieces: [ball] }]
solution:
  # Under the ball, and up to it.
  - scoop: [21, 19, 180]
  - scoop: [66, 19, 180]
  - scoop: [66, 32, 180]
  # Over to the gap, from the right of the ball, and through it.
  - scoop: [66, 32, 270]
  - scoop: [49, 32, 270]
  - scoop: [49, 32, 180]
  - scoop: [49, 110, 180]
  # To its place, from the left of the ball.
  - scoop: [49, 110, 90]
  - scoop: [85, 110, 90]
`;export{e as default};
