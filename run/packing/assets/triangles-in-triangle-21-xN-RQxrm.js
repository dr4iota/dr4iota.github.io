const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-21
title: Twenty-one in a triangle
game: triangles-in-triangle
click: 0
task: Fit the twenty-one triangles into the triangle. They do not all line up.
about: >-
  Maurizio Morandi found this triangle in 2008, the smallest known for twenty-one triangles.
order: 21
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triintri/21.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.20309993, 0]
      - [0.10154997, 0.1758897]
    count: 21
goals: [{ in: room }]
solution:
  - triangle 1: [0, 0, 0]
  - triangle 2: [0.20309994, 0, 0]
  - triangle 3: [0.40619988, 0, 0]
  - triangle 4: [0.77260473, 0.00002051, 359.99421532]
  - triangle 5: [0.60929982, 0, 15.87888783]
  - triangle 6: [0.10154997, 0.1758897, 300]
  - triangle 7: [0.30464991, 0.1758897, 300]
  - triangle 8: [0.6588506, 0.1969627, 315.87888783]
  - triangle 9: [0.48297447, 0.21880193, 315.87888783]
  - triangle 10: [0.10154997, 0.17588971, 0]
  - triangle 11: [0.30464991, 0.17588971, 0]
  - triangle 12: [0.6588506, 0.19696271, 15.87888783]
  - triangle 13: [0.20309994, 0.35177941, 300]
  - triangle 14: [0.48297447, 0.21880194, 15.87888783]
  - triangle 15: [0.53252524, 0.41576464, 315.87888783]
  - triangle 16: [0.35664911, 0.43760387, 315.87888783]
  - triangle 17: [0.20309994, 0.35177942, 0]
  - triangle 18: [0.53252524, 0.41576464, 15.87888783]
  - triangle 19: [0.35664911, 0.43760388, 15.87888783]
  - triangle 20: [0.40619988, 0.63456657, 315.87888783]
  - triangle 21: [0.39845004, 0.6901357, 0]
`;export{n as default};
