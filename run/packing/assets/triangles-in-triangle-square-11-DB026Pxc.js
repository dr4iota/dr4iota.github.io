const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-square-11
title: Eleven in a square
game: triangles-in-square
click: 0
task: Fit the eleven triangles into the square. They do not all line up.
about: >-
  Maurizio Morandi found this square in 2008, the smallest known for eleven triangles.
order: 11
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triinsqu/11.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.40145179, 0]
      - [0.2007259, 0.34766745]
    count: 11
goals: [{ in: room }]
solution:
  - triangle 1: [0.19709641, 0, 0]
  - triangle 2: [0.59854821, 0, 0]
  - triangle 3: [0.39782231, 0.34766745, 300]
  - triangle 4: [0, 0.35395393, 300]
  - triangle 5: [0.65233255, 0.4325042, 330]
  - triangle 6: [0.22283337, 0.38096519, 355.24223466]
  - triangle 7: [0.05793313, 0.35395394, 38.29727026]
  - triangle 8: [0.57477031, 0.44984516, 22.29858478]
  - triangle 9: [1e-8, 0.7512036, 338.29727026]
  - triangle 10: [0.62856914, 0.84767582, 322.29858478]
  - triangle 11: [0.31506174, 1, 300]
`;export{n as default};
