const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: disks-22-circle
title: Twenty-two in a circle
game: disks
task: Fit the twenty-two disks into the circle.
about: >-
  George E. Reis found this circle in 1975, the smallest known for twenty-two disks.
order: 22
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/cirincir/22.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  disk: { disk: 0.18383302, count: 22, color: red }
goals: [{ in: room }]
solution:
  - disk 1: [-0.07147044, -0.81303167]
  - disk 2: [0.29262356, -0.76190549]
  - disk 3: [-0.42106085, -0.69916828]
  - disk 4: [0.59733508, -0.55616484]
  - disk 5: [-0.68520484, -0.44342176]
  - disk 6: [-0.18692108, -0.41569537]
  - disk 7: [0.18072307, -0.41168184]
  - disk 8: [0.78082862, -0.23756094]
  - disk 9: [0.42676572, -0.13847616]
  - disk 10: [-0.81029931, -0.09769109]
  - disk 11: [-0.26884788, -0.05727338]
  - disk 12: [0.09195354, 0.013442]
  - disk 13: [0.80586759, 0.12925152]
  - disk 14: [-0.55803071, 0.16977644]
  - disk 15: [0.39092462, 0.22743877]
  - disk 16: [-0.26158382, 0.38725648]
  - disk 17: [0.10023658, 0.45255828]
  - disk 18: [0.66737081, 0.46983479]
  - disk 19: [-0.61859291, 0.53242026]
  - disk 20: [0.3934436, 0.71507388]
  - disk 21: [-0.32214602, 0.74990031]
  - disk 22: [0.03967438, 0.81520211]
`;export{n as default};
