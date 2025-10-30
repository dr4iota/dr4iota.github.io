const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: disks-13-square
title: Thirteen in a square
game: disks-in-square
task: Fit the thirteen disks into the square.
about: R. Peikert and others proved in 1991 that no smaller square holds thirteen.
order: 13
# From https://www.packomania.com/csq/csq13.html
room: { rect: [1, 1] }
loading: everywhere
margin: 0.0005
pieces:
  disk: { disk: 0.13399351, count: 13, color: yellow }
goals: [{ in: room }]
solution:
  - disk 1: [0.13399351, 0.13399351]
  - disk 2: [0.59024293, 0.13399351]
  - disk 3: [0.85822995, 0.13399351]
  - disk 4: [0.36211822, 0.27462127]
  - disk 5: [0.86600649, 0.40186769]
  - disk 6: [0.59796778, 0.40186918]
  - disk 7: [0.13399351, 0.41524902]
  - disk 8: [0.40117825, 0.59882175]
  - disk 9: [0.73198843, 0.63393709]
  - disk 10: [0.13399351, 0.68323605]
  - disk 11: [0.32998334, 0.86600649]
  - disk 12: [0.59797037, 0.86600649]
  - disk 13: [0.86600649, 0.86600649]
`;export{n as default};
