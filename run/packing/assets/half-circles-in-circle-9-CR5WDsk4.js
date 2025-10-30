const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-circle-9
title: Nine in a circle
game: half-circles
click: 0
task: Fit the nine half circles into the circle.
about: >-
  August Zonkjer found this circle in 2026 with the help of an AI, the smallest known for nine
  half circles.
order: 209
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirincir/9.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.40740991, 0, 1]
      - [-0.40740991, 0]
    count: 9
goals: [{ in: room }]
solution:
  - half 1: [-0.60971147, -0.67990373, 318.11546883]
  - half 2: [-0.16588007, -0.6422001, 298.70040344]
  - half 3: [0.59774493, -0.35793223, 96.97049408]
  - half 4: [0.57262936, -0.15250779, 276.97049408]
  - half 5: [0.23594638, 0.06664887, 83.51908433]
  - half 6: [-0.57717895, 0.13426639, 89.999999]
  - half 7: [-0.16976904, 0.13426639, 72.63995244]
  - half 8: [-0.24031185, 0.54167631, 0]
  - half 9: [0.23789866, 0.54274049, 301.70368251]
`;export{n as default};
