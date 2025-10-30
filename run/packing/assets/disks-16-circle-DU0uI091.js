const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-16-circle
title: Sixteen in a circle
game: disks
task: Fit the sixteen disks into the circle.
about: >-
  Michael Goldberg found this circle in 1971, and Peleg Michael proved in 2026 that no smaller
  one holds sixteen.
order: 16
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/16.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.21666474, count: 16, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.00027822, -0.78333521]
  - disk 2: [-0.41618844, -0.66362738]
  - disk 3: [0.41665974, -0.66333158]
  - disk 4: [-0.70529566, -0.34084037]
  - disk 5: [0.7055376, -0.34033928]
  - disk 6: [-0.21656566, -0.27901695]
  - disk 7: [0.2167638, -0.27886304]
  - disk 8: [-0.77857261, 0.08624854]
  - disk 9: [0.77851115, 0.08680157]
  - disk 10: [-0.34787538, 0.1339385]
  - disk 11: [0.34778015, 0.13418558]
  - disk 12: [-0.00013941, 0.39250017]
  - disk 13: [-0.61359553, 0.48694419]
  - disk 14: [0.61324948, 0.48737993]
  - disk 15: [-0.2608497, 0.73862816]
  - disk 16: [0.26032495, 0.73881327]
`;export{n as default};
