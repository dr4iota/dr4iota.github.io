const e=`id: huarongdao-5
title: 層層設防之一 · Layered Defense I
genus: huarongdao
order: 289
par: 102
space: tessera
board: { p: 4, q: 4 }
region: { rect: [4, 5] }
pieces:
  - { id: cao, cells: [[0, 0], [1, 0], [0, 1], [1, 1]], lattice: true, symmetry: fixed,
      supply: unlimited }
  - { id: vert, cells: [[0, 0], [0, 1]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: horiz, cells: [[0, 0], [1, 0]], lattice: true, symmetry: fixed, supply: unlimited }
  - { id: dot, cells: [[0, 0]], lattice: true, symmetry: fixed, supply: unlimited }
marks: { goal: [[1, 3], [2, 3], [1, 4], [2, 4]] }
rules:
  motion: slide
  slide: { metric: moves }
  terminal: at-goal
  onWin: freeze
  supply:
    kind: roster
    layout:
      - { piece: cao, at: [1, 0], target: true }
      - { piece: vert, at: [0, 0] }
      - { piece: vert, at: [3, 0] }
      - { piece: horiz, at: [1, 2] }
      - { piece: horiz, at: [1, 3] }
      - { piece: horiz, at: [1, 4] }
      - { piece: dot, at: [0, 2] }
      - { piece: dot, at: [3, 2] }
      - { piece: dot, at: [0, 3] }
      - { piece: dot, at: [3, 3] }
about: |
  **層層設防之一** (céng céng shè fáng)
  層 céng layer · 層 céng layer · 設 shè set up · 防 fáng defense. Simplified: 层层设防之一

  Defense in depth: between Cao Cao and the exit the blockers come layer after layer, and each
  layer must be peeled aside. First of two layered openings.

  Shortest solution: **102 steps**. A step is one piece sliding any distance, turns included.
`;export{e as default};
