const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-monotile-gen.mjs.
id: irregular-single-hat-7
title: Seven hats
game: irregular-single
task: Fill the shape with seven hats, leaving no gap.
order: 21
click: 30
room:
  polygon: [[0, 0], [1, -1.732051], [2, -1.732051], [2, -3.464102], [3.5, -4.330127],
    [4, -3.464102], [6, -3.464102], [6.5, -2.598076], [8, -3.464102],
    [9.5, -2.598076], [9, -1.732051], [8, -1.732051], [8, 0], [6.5, 0.866025], [6, 0],
    [5, 0], [5, 1.732051], [6.5, 2.598076], [6, 3.464102], [7, 5.196152],
    [6, 6.928203], [5, 6.928203], [5, 8.660254], [3.5, 9.526279], [3, 8.660254],
    [1, 8.660254], [0.5, 7.794229], [-1, 8.660254], [-2.5, 7.794229], [-2, 6.928203],
    [-3, 5.196152], [-2.5, 4.330127], [-4, 3.464102], [-4, 1.732051], [-3, 1.732051],
    [-2.5, 2.598076], [-1, 1.732051], [-1, 0]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.006928
pieces:
  hat:
    polygon: [[0, 0], [-1.5, -0.866025], [-1, -1.732051], [1, -1.732051],
      [1.5, -0.866025], [3, -1.732051], [4.5, -0.866025], [4, 0], [3, 0],
      [3, 1.732051], [1.5, 2.598076], [1, 1.732051], [0, 1.732051]]
    count: 7
    flip: true
goals: [{ in: room }]
solution:
  - hat 1: [2, 0, -60]
  - hat 2: [5, -1.732051]
  - hat 3: [2, 3.464102, -120]
  - hat 4: [5, 1.732051, -60, over]
  - hat 5: [-1, 5.196152, -120]
  - hat 6: [2, 6.928203, -180]
  - hat 7: [5, 5.196152, 120]
`;export{n as default};
