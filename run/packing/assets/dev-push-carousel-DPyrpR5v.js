const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-push-carousel
title: Around the hub
game: push
stage: dev
task: Push the ball around to its place at the top. The finger cannot take it.
view: { upright: true }
order: 20
# Three parts of a ring of 80° each, between the hub and the wall.
room: { disk: 50 }
pieces:
  hub: { disk: 20, places: [[0, 0]], fixed: true }
  arc:
    polygon: [
      [37.536, -31.497, 0.36397], [37.536, 31.497], [16.087, 13.499, -0.36397],
      [16.087, -13.499]]
    places: [[0, 0, -20], [0, 0, 70], [0, 0, 170]]
    color: orange
  ball: { disk: 13, places: [[0, -35]], held: false, color: blue }
goals:
  - in:
      polygon: [
        [25, 43.301, 0.267949], [-25, 43.301], [-10, 17.321, -0.267949], [10, 17.321]]
    pieces: [ball]
# The parts start at tens of degrees.
click: 10
# A soft hand: a firm one would not let the walls turn what it pulls around.
feel: { firmness: 0.1 }
solution:
  - arc 1: [0, 0, 10]
  - arc 1: [0, 0, 50]
  - arc 1: [0, 0, 90]
  - arc 1: [0, 0, 130]
  - arc 1: [0, 0, 170]
  - arc 1: [0, 0, 210]
  - arc 1: [0, 0, 230]
`;export{e as default};
