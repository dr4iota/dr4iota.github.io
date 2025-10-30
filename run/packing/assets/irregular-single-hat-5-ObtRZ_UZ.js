const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-monotile-gen.mjs.
id: irregular-single-hat-5
title: Five hats
game: irregular-single
task: Fill the shape with five hats, leaving no gap.
about: >-
  David Smith found this tile in 2023. With Joseph Samuel Myers, Craig Kaplan and Chaim
  Goodman-Strauss, he proved that it tiles the plane only without a repeat (arXiv:2303.10798).
  Its tilings need some tiles turned over, so flips are allowed here.
order: 12
click: 30
room:
  polygon: [[0, 0], [0.5, 0.866025], [2, 0], [3.5, 0.866025], [4, 0], [5, 0], [5, 1.732051],
    [6.5, 2.598076], [6, 3.464102], [7, 5.196152], [6, 6.928203], [5, 6.928203],
    [5, 8.660254], [3.5, 9.526279], [3, 8.660254], [1, 8.660254], [0.5, 7.794229],
    [-1, 8.660254], [-2.5, 7.794229], [-2, 6.928203], [-3, 5.196152],
    [-2.5, 4.330127], [-4, 3.464102], [-4, 1.732051], [-3, 1.732051],
    [-2.5, 2.598076], [-1, 1.732051], [-1, 0]]
loading: everywhere
# A thousandth of the room's width between two pieces.
margin: 0.0055
pieces:
  hat:
    polygon: [[0, 0], [-1.5, -0.866025], [-1, -1.732051], [1, -1.732051],
      [1.5, -0.866025], [3, -1.732051], [4.5, -0.866025], [4, 0], [3, 0],
      [3, 1.732051], [1.5, 2.598076], [1, 1.732051], [0, 1.732051]]
    count: 5
    flip: true
goals: [{ in: room }]
solution:
  - hat 1: [2, 3.464102, -120]
  - hat 2: [5, 1.732051, -60, over]
  - hat 3: [-1, 5.196152, -120]
  - hat 4: [2, 6.928203, -180]
  - hat 5: [5, 5.196152, 120]
`;export{n as default};
