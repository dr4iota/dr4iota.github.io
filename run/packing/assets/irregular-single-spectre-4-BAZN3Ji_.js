const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-monotile-gen.mjs.
id: irregular-single-spectre-4
title: Four spectres
game: irregular-single
task: Fill the shape with four spectres, leaving no gap.
about: >-
  The spectre, the second tile of the same team, has curved sides (arXiv:2305.17743). Here it
  has fourteen straight sides, all of one length. Its tilings use only turned copies, never
  mirror images, so no piece is turned over.
order: 11
click: 30
room:
  polygon: [[12.294229, -12.75833], [12.294229, -13.75833], [13.160254, -14.25833],
    [12.660254, -15.124356], [13.660254, -16.856406], [13.160254, -17.722432],
    [14.026279, -18.222432], [14.026279, -19.222432], [13.026279, -19.222432],
    [12.526279, -20.088457], [13.392305, -20.588457], [14.25833, -20.088457],
    [14.75833, -20.954483], [16.75833, -20.954483], [17.25833, -20.088457],
    [16.392305, -19.588457], [16.392305, -18.588457], [17.392305, -18.588457],
    [17.892305, -17.722432], [18.75833, -18.222432], [19.624356, -17.722432],
    [19.124356, -16.856406], [18.124356, -16.856406], [18.124356, -15.856406],
    [16.392305, -14.856406], [15.526279, -15.356406], [15.026279, -14.490381],
    [16.026279, -12.75833], [15.526279, -11.892305], [14.660254, -12.392305],
    [13.794229, -11.892305], [13.294229, -12.75833]]
loading: everywhere
# A thousandth of the room's height between two pieces.
margin: 0.004531
pieces:
  spectre:
    polygon: [[0, 0], [1, 0], [1.5, -0.866025], [2.366025, -0.366025],
      [2.366025, 0.633975], [3.366025, 0.633975], [3.866025, 1.5], [3, 2],
      [2.133975, 1.5], [1.633975, 2.366025], [0.633975, 2.366025],
      [-0.366025, 2.366025], [-0.866025, 1.5], [0, 1]]
    count: 4
goals: [{ in: room }]
solution:
  - spectre 1: [16.392305, -18.588457, -180]
  - spectre 2: [13.160254, -15.990381, -60]
  - spectre 3: [15.526279, -17.088457, -30]
  - spectre 4: [13.794229, -11.892305, -120]
`;export{e as default};
