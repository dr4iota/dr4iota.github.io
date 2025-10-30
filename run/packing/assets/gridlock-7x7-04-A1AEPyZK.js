const e=`id: gridlock-7x7-04
title: 7×7 · 4
genus: gridlock
order: 348
par: 7
space: tessera
board: { p: 4, q: 4 }
region:
  mask:
    - "#######.."
    - "#######.."
    - "#######.."
    - "#########"
    - "#######.."
    - "#######.."
    - "#######.."
marks: { goal: [[7, 3], [8, 3]] }
pieces:
  - { id: red, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: truckV, cells: [[0, 0], [0, 1], [0, 2]], lattice: true, symmetry: fixed,
      supply: unlimited }
  - { id: carV, cells: [[0, 0], [0, 1]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: carH, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: truckH, cells: [[0, 0], [1, 0], [2, 0]], lattice: true, symmetry: fixed,
      supply: unlimited }
rules:
  motion: slide
  slide: { axisLock: true, metric: moves }
  terminal: at-goal
  onWin: freeze
  supply:
    kind: roster
    layout:
      - { piece: red, at: [0, 3], target: true }
      - { piece: truckV, at: [0, 4] }
      - { piece: carV, at: [3, 3] }
      - { piece: carH, at: [1, 0] }
      - { piece: truckH, at: [2, 5] }
      - { piece: truckH, at: [3, 1] }
      - { piece: truckV, at: [2, 1] }
      - { piece: carV, at: [5, 2] }
      - { piece: truckV, at: [6, 1] }
      - { piece: carV, at: [6, 4] }
`;export{e as default};
