const e=`# The sphinx hexiamond scaled ×2 (24 cells), rebuilt from four of itself. Its name and this
# cut were known in the 1960s; who found them first we do not know (arXiv 2304.14388 tells
# what is known). Certified: 24 covers, one way × 4! piece swaps (2026-12-25).
id: sphinx-x2
title: The Double Sphinx
space: tessera
genus: iamond-fill
order: 504.5
board: { p: 3, q: 6 }
orient: edge-down
region: { mask: [....#......., ...###......, ..#########., .###########] }
pieces:
  - id: sphinx
    cells: [[4, 0], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]]
    lattice: true
    supply: { count: 4 }
about: |
  Four sphinxes make a larger sphinx. Four of those make one that is larger still, and so
  on without end. A shape that can build a bigger copy of itself is called a **rep-tile**.
  Three of the four lie here as mirror images of the large one.
`;export{e as default};
