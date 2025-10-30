const e=`# Dad's Puzzler. Its 59 moves are the fewest: the engine's test (fixtures/cases.json) proves it.
id: klotski-dads
title: Dad's Puzzler
genus: klotski
order: 420
par: 59
space: tessera
board: { p: 4, q: 4 }
region: { rect: [4, 5] }
marks: { goal: [[0, 3], [1, 3], [0, 4], [1, 4]] }
pieces:
  - { id: big, cells: [[0, 0], [1, 0], [0, 1], [1, 1]], lattice: true, symmetry: fixed,
      supply: unlimited }
  - { id: vert, cells: [[0, 0], [0, 1]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: horiz, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: dot, cells: [[0, 0]], lattice: true, symmetry: fixed, supply: unlimited }
rules:
  motion: slide
  slide: { metric: moves }
  terminal: at-goal
  onWin: freeze
  supply:
    kind: roster
    layout:
      - { piece: big, at: [0, 0], target: true }
      - { piece: horiz, at: [2, 0] }
      - { piece: horiz, at: [2, 1] }
      - { piece: horiz, at: [2, 3] }
      - { piece: horiz, at: [2, 4] }
      - { piece: vert, at: [0, 3] }
      - { piece: vert, at: [1, 3] }
      - { piece: dot, at: [0, 2] }
      - { piece: dot, at: [1, 2] }
about: |
  Lewis W. Hardy sold this one as the *Pennant Puzzle* in 1909, and it was later known as
  **Dad's Puzzler**. It has one block fewer than Huarong Dao, and no solution is shorter
  than **59 moves**.
`;export{e as default};
