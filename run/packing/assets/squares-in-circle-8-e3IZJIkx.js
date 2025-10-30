const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-8
title: Eight in a circle
game: squares-in-circle
click: 0
task: Fit the eight squares into the circle. They do not all line up.
about: >-
  David W. Cantrell found this circle in 2002, and The-Anh Vu-Le proved in 2026 that no smaller
  one holds eight.
order: 8
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/8.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.50536422, 0]
      - [0.50536422, 0.50536422]
      - [0, 0.50536422]
    count: 8
goals: [{ in: room }]
solution:
  - square 1: [-0.04009742, -0.88517049, 0]
  - square 2: [-0.54546164, -0.83813579, 0]
  - square 3: [0.39890014, -0.37155879, 352.91608854]
  - square 4: [-0.94300747, -0.33277156, 0]
  - square 5: [-0.38625326, -0.33277156, 0]
  - square 6: [0.23855885, 0.1576186, 352.91608854]
  - square 7: [-0.73510167, 0.17259266, 0]
  - square 8: [-0.22973745, 0.45590051, 0]
`;export{n as default};
