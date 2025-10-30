const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-15
title: Fifteen in a circle
game: squares-in-circle
click: 0
task: Fit the fifteen squares into the circle. They do not all line up.
about: >-
  David W. Cantrell found this circle in 2002, the smallest known for fifteen squares.
order: 15
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/15.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.39476713, 0]
      - [0.39476713, 0.39476713]
      - [0, 0.39476713]
    count: 15
goals: [{ in: room }]
solution:
  - square 1: [-0.38959467, -0.73248469, 318.22899611]
  - square 2: [0.11142072, -0.65028642, 318.0089154]
  - square 3: [-0.80026068, -0.59965227, 318.22899611]
  - square 4: [-0.18218447, -0.38639788, 318.0089154]
  - square 5: [0.38447865, -0.36493479, 318.0089154]
  - square 6: [-0.94681992, -0.32176395, 0]
  - square 7: [-0.51877316, -0.32176395, 0]
  - square 8: [0.0910684, -0.10082968, 318.0089154]
  - square 9: [0.42989852, 0.15131561, 315.20343386]
  - square 10: [-0.88385006, 0.07300318, 0]
  - square 11: [-0.48908293, 0.07300318, 0]
  - square 12: [-0.0943158, 0.13178641, 0]
  - square 13: [0.27311689, 0.55369456, 315.20343386]
  - square 14: [-0.50599324, 0.46777031, 0]
  - square 15: [-0.11122611, 0.56419298, 0]
`;export{n as default};
