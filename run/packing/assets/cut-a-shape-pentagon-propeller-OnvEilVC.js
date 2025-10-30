const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: cut-a-shape-pentagon-propeller
title: Pentagon, 5 propellers
game: cut-a-shape
task: Fill the pentagon with the five propellers.
about: >-
  Each propeller has one straight side, a side of the pentagon, and two arcs that meet at the
  middle. Turned about the middle by 72 degrees, each one takes the next side, so the five are
  the same and each is a fifth of the pentagon.
order: 16
click: 36
# The pentagon has its corners 100 from its middle, at 0, 72, 144, 216 and 288 degrees. A
# propeller's arc from the middle to its first corner bows into it, with a bulge of tan 18
# degrees, the quarter of its angle of 72 degrees; the arc from the last corner back bows out.
room:
  polygon: [[100, 0], [30.901699, 95.105652], [-80.901699, 58.778525],
    [-80.901699, -58.778525], [30.901699, -95.105652]]
loading: everywhere
margin: 0.090451
pieces:
  propeller:
    polygon: [[0, 0, -0.324920], [100, 0], [30.901699, 95.105652, 0.324920]]
    count: 5
goals: [{ in: room }]
solution:
  - propeller 1: [0, 0]
  - propeller 2: [0, 0, 72]
  - propeller 3: [0, 0, 144]
  - propeller 4: [0, 0, 216]
  - propeller 5: [0, 0, 288]
`;export{e as default};
