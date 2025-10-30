const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-find-way-crowd
title: Through the crowd
game: find-way
stage: dev
task: Bring the red square to the top.
view: { upright: true }
order: 10
room: { rect: [100, 130] }
pieces:
  red: { rect: [15, 15], places: [[42, 2]], color: red }
  # Loose rows of five, each one kind farther than the last.
  square:
    rect: [15, 15]
    color: blue
    places: [
      [2, 20], [60.5, 20], [41, 38], [21.5, 56], [80, 56], [2, 74], [60.5, 74], [41, 92]]
  disk:
    disk: 8
    color: teal
    places: [
      [29.5, 28], [88, 28], [10, 46], [68.5, 46], [49, 64], [29.5, 82], [88, 82], [10, 100],
      [68.5, 100]]
  triangle:
    polygon: [[0, 0], [17, 0], [8.5, 15]]
    color: yellow
    places: [
      [41, 20], [21.5, 38], [80, 38], [2, 56], [60.5, 56], [41, 74], [21.5, 92], [80, 92]]
goals: [{ in: { rect: [100, 20], at: [0, 110] }, pieces: [red] }]
solution:
  - red: [56, 42]
  - red: [26, 114]
`;export{e as default};
