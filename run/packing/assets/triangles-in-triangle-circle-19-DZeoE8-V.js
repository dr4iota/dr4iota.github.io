const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-19
title: Nineteen in a circle
game: triangles-in-circle
click: 0
task: Fit the nineteen triangles into the circle.
about: >-
  Haym Hirsh found this circle in 2019, the smallest known for nineteen triangles.
order: 19
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/19.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.54772255, 0]
      - [0.27386128, 0.47434164]
    count: 19
goals: [{ in: room }]
solution:
  - triangle 1: [-0.23149479, -0.9486833, 0]
  - triangle 2: [0.04236649, -0.47434165, 300]
  - triangle 3: [-0.66346995, -0.74820293, 0]
  - triangle 4: [-0.93733123, -0.27386128, 300]
  - triangle 5: [-0.38960867, -0.27386128, 300]
  - triangle 6: [0.43197517, -0.20048037, 300]
  - triangle 7: [0.04236649, -0.47434165, 0]
  - triangle 8: [-0.70583644, -0.27386128, 0]
  - triangle 9: [0.43197517, -0.20048037, 0]
  - triangle 10: [-0.31622776, 0, 330]
  - triangle 11: [-0.97969772, 0.20048037, 300]
  - triangle 12: [0.15811389, 0.27386128, 300]
  - triangle 13: [-0.59008904, 0.47434165, 300]
  - triangle 14: [-0.97969772, 0.20048037, 0]
  - triangle 15: [-0.15811388, 0.27386128, 0]
  - triangle 16: [0.38960868, 0.27386128, 0]
  - triangle 17: [0.1157474, 0.74820293, 300]
  - triangle 18: [-0.59008904, 0.47434165, 0]
  - triangle 19: [-0.31622776, 0.9486833, 300]
`;export{n as default};
