const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-17
title: Seventeen squares
game: squares
task: Fit the seventeen squares into the large one. They lie at several odd angles.
about: >-
  John Bidwell found this square in 1998, when he was a student, and Marc Leonard Overbeck and
  others proved in 2026 that no smaller one holds seventeen.
order: 40
# From https://kingbird.myphotos.cc/packing/square-17.svg
room: { rect: [4.67553009, 4.67553009] }
loading: everywhere
margin: 0.0023378
pieces:
  square: { rect: [1, 1], count: 17, color: blue }
goals: [{ in: room }]
click: 0
solution:
  - square 1: [0, 0]
  - square 2: [1.84732483, 0]
  - square 3: [3.67553009, 0]
  - square 4: [3.67553009, 1.56206996]
  - square 5: [0, 2.67553009]
  - square 6: [3.67553009, 2.67553009]
  - square 7: [0, 3.67553009]
  - square 8: [1, 3.67553009]
  - square 9: [2.67553009, 3.67553009]
  - square 10: [3.67553009, 3.67553009]
  - square 11: [1.50006946, 0.5832845, 50.19504102]
  - square 12: [3.14206783, 0.60347223, 36.62378638]
  - square 13: [2.35260446, 1.17455079, 50.19504102]
  - square 14: [0.76822812, 1.26712578, 50.19504102]
  - square 15: [1.62076313, 1.85839207, 50.19504102]
  - square 16: [3.09115375, 1.86080311, 50.19504102]
  - square 17: [2.35931241, 2.54464439, 50.19504102]
`;export{e as default};
