const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-18-triangle
title: Eighteen in a triangle
game: disks-in-triangle
task: Fit the eighteen disks into the triangle.
about: >-
  Hans Melissen and P. C. Schuur found this triangle in 1995, the smallest known for eighteen
  disks.
order: 18
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirintri/18.json
room:
  polygon: [[0, 0], [1, 0], [0.5, 0.8660254]]
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.07522309, count: 18, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [0.13029021, 0.07522309]
  - disk 2: [0.34954958, 0.07522309]
  - disk 3: [0.49999576, 0.07522309]
  - disk 4: [0.7192636, 0.07522309]
  - disk 5: [0.86970979, 0.07522309]
  - disk 6: [0.60962968, 0.17824958]
  - disk 7: [0.2399199, 0.17825408]
  - disk 8: [0.7944867, 0.2055133]
  - disk 9: [0.3839622, 0.22168068]
  - disk 10: [0.51514923, 0.2953286]
  - disk 11: [0.68485277, 0.30853979]
  - disk 12: [0.27433251, 0.32471167]
  - disk 13: [0.50032977, 0.44504312]
  - disk 14: [0.35018959, 0.45463379]
  - disk 15: [0.65044618, 0.45499879]
  - disk 16: [0.42477691, 0.58528901]
  - disk 17: [0.57522309, 0.58528901]
  - disk 18: [0.5, 0.71557922]
`;export{n as default};
