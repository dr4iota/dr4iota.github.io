const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-irregular-gen.mjs.
id: irregular-single-twelve-0
title: Twelve pentagons
game: irregular-single
task: Fill the shape with the twelve pentagons, leaving no gap.
about: >-
  The Cairo tiling is named after the city of Cairo, where its pattern is used for paving. This
  shape is twelve of its pentagons, with no gap.
order: 30
click: 30
# From Wikipedia, "Cairo tiling"
room:
  polygon: [[3.464102, 4.464102], [1.732051, 3.464102], [1.732051, 2.732051], [0, 1.732051],
    [0, 1], [1.732051, 0], [3.464102, 1], [5.196152, 0], [6.928203, 1],
    [6.928203, 1.732051], [5.196152, 2.732051], [5.196152, 3.464102]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.003464
pieces:
  pentagon:
    polygon: [[0, 0], [0.866025, 0.5], [0.366025, 1.366025],
      [-0.366025, 1.366025], [-0.866025, 0.5]]
    count: 12
goals: [{ in: room }]
solution:
  - pentagon 1: [1.732051, 0]
  - pentagon 2: [5.196152, 0]
  - pentagon 3: [1.366025, 1.366025, 90]
  - pentagon 4: [2.098076, 1.366025, -90]
  - pentagon 5: [4.830127, 1.366025, 90]
  - pentagon 6: [5.562178, 1.366025, -90]
  - pentagon 7: [1.732051, 2.732051, -180]
  - pentagon 8: [5.196152, 2.732051, -180]
  - pentagon 9: [3.464102, 1.732051]
  - pentagon 10: [3.098076, 3.098076, 90]
  - pentagon 11: [3.830127, 3.098076, -90]
  - pentagon 12: [3.464102, 4.464102, -180]
`;export{n as default};
