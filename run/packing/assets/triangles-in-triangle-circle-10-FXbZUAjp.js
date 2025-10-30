const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-10
title: Ten in a circle
game: triangles-in-circle
click: 0
task: Fit the ten triangles into the circle. They do not all line up.
about: >-
  Jonathan Viquerat found this circle in 2026, the smallest known for ten triangles.
order: 10
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/10.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.72218785, 0]
      - [0.36109393, 0.62543302]
    count: 10
goals: [{ in: room }]
solution:
  - triangle 1: [-0.09514062, -0.77898124, 0]
  - triangle 2: [-0.24526171, -0.96945691, 57.24034023]
  - triangle 3: [0.26595331, -0.15354821, 300]
  - triangle 4: [-0.57582444, -0.32736379, 357.24034023]
  - triangle 5: [-0.64903965, -0.44114741, 57.24034023]
  - triangle 6: [0.26595331, -0.15354821, 0]
  - triangle 7: [-0.19549309, 0.29806924, 300]
  - triangle 8: [-0.97960238, 0.20094571, 357.24034023]
  - triangle 9: [-0.07391171, 0.29806924, 13.92662912]
  - triangle 10: [-0.57491989, 0.8182097, 313.92662912]
`;export{n as default};
