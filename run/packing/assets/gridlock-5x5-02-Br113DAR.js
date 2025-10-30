const e=`id: gridlock-5x5-02
title: 5×5 · 2
genus: gridlock
order: 331
par: 3
space: tessera
board: { p: 4, q: 4 }
region:
  mask:
    - "#####.."
    - "#####.."
    - "#######"
    - "#####.."
    - "#####.."
marks: { goal: [[5, 2], [6, 2]] }
pieces:
  - { id: red, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: carH, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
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
      - { piece: red, at: [0, 2], target: true }
      - { piece: carH, at: [3, 4] }
      - { piece: truckH, at: [2, 0] }
      - { piece: carV, at: [3, 2] }
`;export{e as default};
