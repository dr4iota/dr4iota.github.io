const e=`id: gridlock-7x7-18
title: 7×7 · 18
genus: gridlock
order: 362
par: 21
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
  - { id: truckH, cells: [[0, 0], [1, 0], [2, 0]], lattice: true, symmetry: fixed,
      supply: unlimited }
  - { id: carV, cells: [[0, 0], [0, 1]], lattice: true, symmetry: fixed, supply: unlimited }
rules:
  motion: slide
  slide: { axisLock: true, metric: moves }
  terminal: at-goal
  onWin: freeze
  supply:
    kind: roster
    layout:
      - { piece: red, at: [0, 3], target: true }
      - { piece: truckV, at: [6, 1] }
      - { piece: truckH, at: [1, 5] }
      - { piece: carV, at: [2, 0] }
      - { piece: truckV, at: [3, 1] }
      - { piece: carV, at: [2, 2] }
      - { piece: truckV, at: [5, 1] }
      - { piece: truckH, at: [3, 0] }
      - { piece: carV, at: [5, 4] }
      - { piece: carV, at: [4, 4] }
      - { piece: carV, at: [0, 0] }
      - { piece: truckV, at: [1, 0] }
`;export{e as default};
