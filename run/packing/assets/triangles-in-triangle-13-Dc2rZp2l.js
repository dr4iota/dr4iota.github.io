const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-13
title: Thirteen in a triangle
game: triangles-in-triangle
click: 0
task: Fit the thirteen triangles into the triangle. They do not all line up.
about: >-
  Maurizio Morandi found this triangle in 2008, the smallest known for thirteen triangles.
order: 13
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triintri/13.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.25047864, 0]
      - [0.12523932, 0.21692087]
    count: 13
goals: [{ in: room }]
solution:
  - triangle 1: [0, 0, 0]
  - triangle 2: [0.49904271, 0, 0]
  - triangle 3: [0.74952136, 0, 0]
  - triangle 4: [0.25047865, 0, 27.32866702]
  - triangle 5: [0.62428204, 0.21692087, 300]
  - triangle 6: [0.36757668, 0.18259987, 5.01085994]
  - triangle 7: [0.62428204, 0.21692087, 0]
  - triangle 8: [0.22386915, 0.38775273, 305.01085994]
  - triangle 9: [0.4733905, 0.40963068, 305.01085994]
  - triangle 10: [0.25047865, 0.39008585, 5.01085994]
  - triangle 11: [0.5, 0.41196379, 5.01085994]
  - triangle 12: [0.35629247, 0.61711665, 305.01085994]
  - triangle 13: [0.3772861, 0.64384823, 359.9493448]
`;export{n as default};
