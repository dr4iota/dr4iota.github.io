const e=`# Four V pentominoes on a cross with arms two wide. Engine-verified (2026-12-25): 24 raw
# assignments = 1 solution × 4! piece swaps.
id: fill-cross
title: Four V's · cross
genus: fill
order: 19
space: tessera
board: { p: 4, q: 4 }
region: { mask: ['..##..', '..##..', '######', '######', '..##..', '..##..'] }
pieces:
  - { id: V#1, cells: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]], lattice: true, symmetry: free }
  - { id: V#2, cells: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]], lattice: true, symmetry: free }
  - { id: V#3, cells: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]], lattice: true, symmetry: free }
  - { id: V#4, cells: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]], lattice: true, symmetry: free }
about: |
  Four copies of the **V**, the pentomino with two arms of the same length, and a cross that
  is two squares wide everywhere. There is exactly one way. Look for the squares where a V
  can turn its corner.
`;export{e as default};
