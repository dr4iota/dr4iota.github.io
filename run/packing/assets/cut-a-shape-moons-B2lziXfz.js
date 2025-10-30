const o=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: cut-a-shape-moons
title: Moons and waves
game: cut-a-shape
task: Fill the round room with the two moons and the two waves.
order: 11
# The room's circle goes through (-50, 0) and (-14, 48), as 14² + 48² = 50². The inner edge of a
# moon goes from there through (-28, 0): its height over the chord is 14, and half the chord 48.
# A wave is a half of what the moons leave, cut along two arcs that make an S.
room: { disk: 50 }
loading: everywhere
margin: 0.05
pieces:
  moon: { polygon: [[-14, 48, 0.75], [-14, -48, -0.291667]], count: 2, color: yellow }
  wave:
    polygon: [
      [28, 0, 0.142857], [14, 48, 0.142857], [-14, 48, 0.142857], [-28, 0, -0.5],
      [0, 0, 0.5]]
    count: 2
    color: blue
goals: [{ in: room }]
solution:
  - moon 1: [0, 0]
  - wave 1: [0, 0]
  - moon 2: [0, 0, 180]
  - wave 2: [0, 0, 180]
`;export{o as default};
