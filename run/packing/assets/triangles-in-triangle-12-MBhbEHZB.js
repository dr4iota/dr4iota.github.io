const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-triangle-gen.mjs, from the search in
# apps/nesting-web/scripts/nesting-triangle-pack.mjs.
id: triangles-in-triangle-12
title: Twelve in a triangle
game: triangles-in-triangle
click: 0
task: Fit all the triangles into the triangle. Some lie turned.
about: >-
  David W. Cantrell found this triangle in 2007, the smallest known for twelve triangles, and
  Iota's team obtained this solution while developing the game.
order: 12
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.25777039, 0]
      - [0.12888519, 0.2232357]
    count: 12
goals: [{ in: room }]
solution:
  - triangle 1: [0.25777338, 1.2e-7, 120.00000819]
  - triangle 2: [0.38668711, 0.22324572, 239.99567577]
  - triangle 3: [0.80252977, 0.34202817, 139.99386879]
  - triangle 4: [0.80252965, 0.34202794, 200.0000546]
  - triangle 5: [0.58411902, 0.38891881, 199.99302778]
  - triangle 6: [0.58411608, 0.38892555, 139.99461971]
  - triangle 7: [0.25777069, 0.44647175, 239.99999776]
  - triangle 8: [0.51555581, 1.7e-7, 20.00007836]
  - triangle 9: [0.3711148, 0.64278949, 360.00000286]
  - triangle 10: [0.38665204, 0.55464938, 319.99461805]
  - triangle 11: [0.25777356, 1.6e-7, 60.00000975]
  - triangle 12: [0.87069456, 0.22346671, 239.99087578]
`;export{n as default};
