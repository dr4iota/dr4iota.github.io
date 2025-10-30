const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-triangle-10
title: Ten in a triangle
game: half-circles
click: 0
task: Fit the ten half circles into the triangle.
about: >-
  Lam Yik Kit found this triangle in 2026 with the help of an AI, the smallest known for ten
  half circles.
order: 310
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirintri/10.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.1537754, 0, 1]
      - [-0.1537754, 0]
    count: 10
goals: [{ in: room }]
solution:
  - half 1: [0.51488466, 0, 0]
  - half 2: [0.82243546, 0, 0]
  - half 3: [0.39112476, 0.09741486, 39.30792741]
  - half 4: [0.08878227, 0.1537754, 240]
  - half 5: [0.35508293, 0.25266153, 357.83653106]
  - half 6: [0.66254969, 0.25985086, 46.75189972]
  - half 7: [0.66866006, 0.26634681, 226.75189972]
  - half 8: [0.58878227, 0.4046992, 8.07627235]
  - half 9: [0.32243546, 0.5584746, 240]
  - half 10: [0.58878227, 0.71225, 120]
`;export{n as default};
