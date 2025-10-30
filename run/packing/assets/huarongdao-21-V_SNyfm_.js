const e=`id: huarongdao-21
title: 一路進軍 · Single Column
genus: huarongdao
order: 270
par: 58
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
      - { piece: vert, at: [0, 2] }
      - { piece: vert, at: [1, 2] }
      - { piece: vert, at: [2, 2] }
      - { piece: horiz, at: [1, 4] }
      - { piece: dot, at: [3, 0] }
      - { piece: dot, at: [3, 1] }
      - { piece: dot, at: [3, 2] }
      - { piece: dot, at: [3, 3] }
about: |
  **一路進軍** (yī lù jìn jūn)
  一 yī one · 路 lù road · 進 jìn advance · 軍 jūn army. Simplified: 一路进军

  The whole army pushes up a single road in one long column.

  Shortest solution: **58 steps**. A step is one piece sliding any distance, turns included.
`;export{e as default};
