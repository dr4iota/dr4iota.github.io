const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: triangles-in-triangle-circle-11
title: Eleven in a circle
game: triangles-in-circle
click: 0
task: Fit the eleven triangles into the circle. They do not all line up.
about: >-
  David W. Cantrell found this circle in 2012, the smallest known for eleven triangles.
order: 11
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/triincir/11.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  triangle:
    polygon:
      - [0, 0]
      - [0.68166871, 0]
      - [0.34083436, 0.59034242]
    count: 11
goals: [{ in: room }]
solution:
  - triangle 1: [-0.64375354, -0.76523289, 339.85543126]
  - triangle 2: [-0.00378479, -0.99999284, 39.85543126]
  - triangle 3: [-0.98458789, -0.17489047, 300]
  - triangle 4: [0.60248252, -0.7345595, 55.82957442]
  - triangle 5: [-0.25599982, -0.30430819, 349.92771712]
  - triangle 6: [-0.98458789, -0.17489047, 0]
  - triangle 7: [-0.25599981, -0.30430818, 49.92771712]
  - triangle 8: [0.34435302, 0.06138163, 340.10693671]
  - triangle 9: [0.34435302, 0.06138163, 40.10693671]
  - triangle 10: [-0.82684198, 0.4678623, 344.02585923]
  - triangle 11: [0.0015354, 0.34977758, 59.74849393]
`;export{n as default};
