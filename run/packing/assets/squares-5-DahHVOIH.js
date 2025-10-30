const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: squares-5
title: Five squares
game: squares
task: Fit the five squares into the large one. One of them has to be turned.
about: >-
  Frits Göbel found this square in 1979 and proved that no smaller one holds five.
order: 10
# They fit in a square of side 2 + 1/√2 and in no smaller one, so with this margin the last one
# gets in only if the others make room for it.
room: { rect: [2.70710678, 2.70710678] }
loading: everywhere
margin: 0.00135355
pieces:
  square: { rect: [1, 1], count: 5 }
goals: [{ in: room }]
solution:
  - square 1: [0, 0]
  - square 2: [1.70710678, 0]
  - square 3: [0, 1.70710678]
  - square 4: [1.70710678, 1.70710678]
  - square 5: [1.35355339, 0.64644661, 45]
`;export{e as default};
