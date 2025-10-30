const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-10
title: Ten squares
game: squares
task: Fit the ten squares into the large one.
about: >-
  Frits Göbel found this square in 1979, and Walter Stromquist proved in 2003 that no smaller
  one holds ten.
order: 20
# From https://kingbird.myphotos.cc/packing/square-10.svg
room: { rect: [3.70710678, 3.70710678] }
loading: everywhere
margin: 0.0018536
pieces:
  square: { rect: [1, 1], count: 10, color: teal }
goals: [{ in: room }]
solution:
  - square 1: [0, 0]
  - square 2: [1, 0]
  - square 3: [2.70710678, 0]
  - square 4: [0, 1]
  - square 5: [2.70710678, 1.70710678]
  - square 6: [0, 2.70710678]
  - square 7: [1.70710678, 2.70710678]
  - square 8: [2.70710678, 2.70710678]
  - square 9: [2.20710678, 0.79289322, 45]
  - square 10: [1.5, 1.5, 45]
`;export{e as default};
