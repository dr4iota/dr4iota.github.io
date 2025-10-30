const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-half-circle-4
title: Four in a half circle
game: half-circles
click: 0
task: Fit the four half circles into the large one.
about: >-
  Lam Yik Kit found this half circle in 2026 with the help of an AI, the smallest known for four
  half circles.
order: 404
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsemcir/4.json
room: { polygon: [[1, 0, 1], [-1, 0]] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.44721359, 0, 1]
      - [-0.44721359, 0]
    count: 4
goals: [{ in: room }]
solution:
  - half 1: [0, 0, 0]
  - half 2: [-0.77459667, 0.4472136, 240]
  - half 3: [0.77459667, 0.4472136, 120]
  - half 4: [0, 0.89442719, 180]
`;export{n as default};
