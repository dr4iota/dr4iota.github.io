const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-22
title: Twenty-two in a circle
game: squares-in-circle
click: 0
task: Fit the twenty-two squares into the circle. They do not all line up.
about: >-
  Haowei Lin found this circle in 2026, the smallest known for twenty-two squares.
order: 22
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/22.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.32977187, 0]
      - [0.32977187, 0.32977187]
      - [0, 0.32977187]
    count: 22
goals: [{ in: room }]
solution:
  - square 1: [-0.18356818, -0.98087283, 1.51640703]
  - square 2: [0.14621475, -0.89105526, 2.02922727]
  - square 3: [-0.5223077, -0.8527365, 359.96441689]
  - square 4: [-0.77456599, -0.6324931, 29.74369095]
  - square 5: [-0.15846854, -0.55955167, 0]
  - square 6: [0.50107521, -0.55650078, 0]
  - square 7: [0.17130334, -0.54943954, 0]
  - square 8: [-0.48824042, -0.522976, 0]
  - square 9: [0.64260496, -0.2128192, 355.77394793]
  - square 10: [0.31270189, -0.20242746, 355.77394793]
  - square 11: [-0.01744659, -0.19535681, 355.77394793]
  - square 12: [-0.80122589, -0.04758436, 317.89949408]
  - square 13: [-0.34692945, -0.17927826, 355.77394793]
  - square 14: [-0.96468983, 0.26338854, 317.89949408]
  - square 15: [0.58928216, 0.10780626, 6.06653818]
  - square 16: [0.2088281, 0.13280429, 357.16089745]
  - square 17: [-0.44893557, 0.15434887, 357.84546384]
  - square 18: [-0.11476109, 0.26517163, 357.84537309]
  - square 19: [-0.80720807, 0.56554484, 317.89949408]
  - square 20: [0.28993057, 0.45895939, 357.16089745]
  - square 21: [-0.36300167, 0.60862094, 357.16089745]
  - square 22: [-0.0314535, 0.63626688, 357.16089745]
`;export{n as default};
