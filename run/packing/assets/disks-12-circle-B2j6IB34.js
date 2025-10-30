const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-12-circle
title: Twelve in a circle
game: disks
task: Fit the twelve disks into the circle.
about: >-
  Sidney Kravitz found this circle in 1967, and Ferenc Fodor proved in 2000 that no smaller one
  holds twelve.
order: 12
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/12.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.24816347, count: 12, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-2e-8, -0.75183653]
  - disk 2: [-0.46850994, -0.58801072]
  - disk 3: [0.4685099, -0.58801075]
  - disk 4: [-0.24816348, -0.14327724]
  - disk 5: [0.24816347, -0.14327725]
  - disk 6: [-0.7434872, -0.1117361]
  - disk 7: [0.74348719, -0.11173615]
  - disk 8: [1e-8, 0.28655449]
  - disk 9: [-0.65110952, 0.37591829]
  - disk 10: [0.65110955, 0.37591824]
  - disk 11: [-0.27497725, 0.69974687]
  - disk 12: [0.2749773, 0.69974685]
`;export{n as default};
