const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: half-circles-in-square-11
title: Eleven in a square
game: half-circles
click: 0
task: Fit the eleven half circles into the square.
about: >-
  August Zonkjer found this square in 2026 with the help of an AI, the smallest known for eleven
  half circles.
order: 111
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/semcirinsqu/11.json
room: { rect: [1, 1] }
loading: everywhere
margin: 0.001
pieces:
  half:
    polygon:
      - [0.21802657, 0, 1]
      - [-0.21802657, 0]
    count: 11
goals: [{ in: room }]
solution:
  - half 1: [0, 0.21802658, 270]
  - half 2: [0.27148027, 0.21802658, 233.42743338]
  - half 3: [0.52265075, 0.21802658, 240.23192111]
  - half 4: [0.78197342, 0.21802658, 237.21982563]
  - half 5: [0.38708164, 0.41880046, 60.48532631]
  - half 6: [0.89939824, 0.43757994, 62.52124271]
  - half 7: [0.6506024, 0.44173167, 60.23192111]
  - half 8: [0.21802658, 0.56394685, 37.45002713]
  - half 9: [0.78197342, 0.8575249, 220.80418197]
  - half 10: [0.49673026, 0.89930727, 207.50570748]
  - half 11: [0.21802658, 1, 180]
`;export{n as default};
