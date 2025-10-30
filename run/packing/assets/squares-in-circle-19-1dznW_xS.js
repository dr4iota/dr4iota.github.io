const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-19
title: Nineteen in a circle
game: squares-in-circle
click: 0
task: Fit the nineteen squares into the circle. They do not all line up.
about: >-
  Milan Kovacic found this circle in 2026, the smallest known for nineteen squares.
order: 19
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/19.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.35695114, 0]
      - [0.35695114, 0.35695114]
      - [0, 0.35695114]
    count: 19
goals: [{ in: room }]
solution:
  - square 1: [-0.0436213, -0.94964436, 0]
  - square 2: [-0.40057245, -0.91626508, 0]
  - square 3: [0.31332985, -0.69719892, 352.30435346]
  - square 4: [-0.11505362, -0.53786093, 351.16364551]
  - square 5: [-0.82895592, -0.55931393, 0]
  - square 6: [-0.47200477, -0.55931393, 0]
  - square 7: [0.55474433, -0.36962546, 352.30435346]
  - square 8: [0.15779782, -0.2190392, 351.16364551]
  - square 9: [-0.97931062, -0.20236278, 0]
  - square 10: [-0.62235947, -0.20236278, 0]
  - square 11: [-0.19491671, -0.16420692, 351.16364551]
  - square 12: [0.55344027, -0.00925396, 352.30435346]
  - square 13: [0.20735709, 0.13449507, 351.16364551]
  - square 14: [-0.85925975, 0.15458837, 0]
  - square 15: [-0.5023086, 0.15458837, 0]
  - square 16: [-0.14535745, 0.18932735, 351.16364551]
  - square 17: [0.19921826, 0.49699896, 351.16364551]
  - square 18: [-0.49570552, 0.51153952, 0]
  - square 19: [-0.13875437, 0.6369625, 356.400019]
`;export{n as default};
