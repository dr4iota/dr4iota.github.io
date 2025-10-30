const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-square-9
title: Nine in a square
game: triangles-in-square
click: 0
task: Fit the nine triangles into the square. They do not all line up.
about: >-
  Maurizio Morandi found this square in 2008, the smallest known for nine triangles.
order: 9
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triinsqu/9.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.43715665, 0]
      - [0.21857833, 0.37858876]
    count: 9
goals: [{ in: room }]
solution:
  - triangle 1: [0, 0, 0]
  - triangle 2: [0.43715666, 0, 0]
  - triangle 3: [0.21857833, 0.37858877, 300]
  - triangle 4: [0.59544872, 0.42523542, 322.26899876]
  - triangle 5: [0.11262602, 0.43641141, 352.39922335]
  - triangle 6: [0.53664137, 0.40115394, 22.26899876]
  - triangle 7: [0.00154666, 0.56284608, 30.20271232]
  - triangle 8: [0.59544872, 0.83433708, 322.26899876]
  - triangle 9: [0.25393759, 1, 300]
`;export{n as default};
