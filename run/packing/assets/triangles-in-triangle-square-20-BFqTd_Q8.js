const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-square-20
title: Twenty in a square
game: triangles-in-square
click: 0
task: Fit the twenty triangles into the square. They do not all line up.
about: >-
  Ian Watson found this square in 2026, the smallest known for twenty triangles.
order: 20
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triinsqu/20.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.30954503, 0]
      - [0.15477252, 0.26807386]
    count: 20
goals: [{ in: room }]
solution:
  - triangle 1: [0.06292528, 0, 0]
  - triangle 2: [0.38090993, 0, 0]
  - triangle 3: [0.69045497, 0, 0]
  - triangle 4: [0.21985085, 0.26434466, 301.35298396]
  - triangle 5: [0.53568245, 0.26807386, 300]
  - triangle 6: [0, 0.14238599, 30]
  - triangle 7: [0.72187142, 0.35116145, 326.03740902]
  - triangle 8: [0.26297527, 0.2653632, 20.88979511]
  - triangle 9: [0.45044676, 0.45843917, 322.04922839]
  - triangle 10: [0, 0.45193102, 330]
  - triangle 11: [0.72187142, 0.35116145, 26.03740902]
  - triangle 12: [0.45044676, 0.45843917, 22.04922839]
  - triangle 13: [0, 0.45193102, 30]
  - triangle 14: [0.2046483, 0.65826686, 320.88979511]
  - triangle 15: [0.73192614, 0.66651157, 330]
  - triangle 16: [0.53568245, 0.73192614, 0]
  - triangle 17: [0.21021127, 0.70434124, 12.77315976]
  - triangle 18: [0, 0.93156217, 312.77315976]
  - triangle 19: [0.38090993, 1, 300]
  - triangle 20: [0.69045497, 1, 300]
`;export{n as default};
