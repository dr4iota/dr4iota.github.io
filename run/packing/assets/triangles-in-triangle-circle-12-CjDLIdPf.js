const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-12
title: Twelve in a circle
game: triangles-in-circle
click: 0
task: Fit the twelve triangles into the circle. They do not all line up.
about: >-
  David W. Cantrell found this circle in 2005, the smallest known for twelve triangles.
order: 12
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/12.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.66350607, 0]
      - [0.33175303, 0.57461311]
    count: 12
goals: [{ in: room }]
solution:
  - triangle 1: [-0.20099553, -0.97959216, 7.7800314]
  - triangle 2: [-0.60748034, -0.45517781, 307.7800314]
  - triangle 3: [0.45640303, -0.88977316, 46.53045621]
  - triangle 4: [-0.52351127, -0.44370528, 7.7800314]
  - triangle 5: [-0.99989684, 0.01436311, 300]
  - triangle 6: [0.26761898, -0.2536907, 346.53045621]
  - triangle 7: [-0.18619195, 0.14892739, 302.48339286]
  - triangle 8: [-0.99989684, 0.01436312, 0]
  - triangle 9: [-0.36087099, 0.17052806, 0]
  - triangle 10: [0.30781928, 0.20304231, 3.4094552]
  - triangle 11: [-0.72546486, 0.68825921, 300]
  - triangle 12: [-0.05869383, 0.7963681, 300]
`;export{n as default};
