const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-11
title: Eleven in a circle
game: squares-in-circle
click: 0
task: Fit the eleven squares into the circle. They do not all line up.
about: >-
  Milan Kovacic found this circle, the smallest known for eleven squares.
order: 11
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/11.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.45169834, 0]
      - [0.45169834, 0.45169834]
      - [0, 0.45169834]
    count: 11
goals: [{ in: room }]
solution:
  - square 1: [-0.45073147, -0.89265958, 0]
  - square 2: [0.00096688, -0.89168054, 0]
  - square 3: [0.39108212, -0.41355917, 336.77762249]
  - square 4: [-0.46984948, -0.44096123, 0]
  - square 5: [-0.92154783, -0.38826484, 0]
  - square 6: [-0.01815113, -0.22177516, 336.77762249]
  - square 7: [-0.37089537, 0.01073712, 0]
  - square 8: [0.33274603, 0.14428927, 331.95790813]
  - square 9: [-0.85711094, 0.06343351, 0]
  - square 10: [0.04628576, 0.56730419, 331.95790813]
  - square 11: [-0.40541259, 0.46243547, 0]
`;export{n as default};
