const e=`id: klotski-17
title: 17
genus: klotski
order: 416
par: 26
space: tessera
board: { p: 4, q: 4 }
region: { rect: [4, 4] }
marks: { goal: [[2, 3], [3, 3]] }
pieces:
  - { id: hbar, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: vbar, cells: [[0, 0], [0, 1]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: dot, cells: [[0, 0]], lattice: true, symmetry: fixed, supply: unlimited }
rules:
  motion: slide
  slide: { metric: moves }
  terminal: at-goal
  onWin: freeze
  supply:
    kind: roster
    layout:
      - { piece: hbar, at: [2, 0], target: true }
      - { piece: hbar, at: [0, 3] }
      - { piece: vbar, at: [1, 1] }
      - { piece: vbar, at: [0, 1] }
      - { piece: dot, at: [1, 0] }
      - { piece: dot, at: [0, 0] }
      - { piece: vbar, at: [3, 1] }
      - { piece: dot, at: [2, 3] }
      - { piece: dot, at: [2, 2] }
`;export{e as default};
