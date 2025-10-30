const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-find-way-sofa
title: The sofa
game: find-way
stage: dev
task: Take the sofa around the corner to the end of the hallway. It has to turn on the way.
about: >-
  How large can a sofa be that gets around a corner? Leo Moser asked in 1966. This one is
  usually credited to John Hammersley, from 1968, made a little thinner. Joseph Gerver's of
  1992 is larger than Hammersley's by less than one percent, and in 2024 Jineon Baek put
  forward a proof that none is larger than that.
view: { upright: true }
order: 30
# A hallway 1 wide. The sofa is thinner by a fiftieth than the one that just goes
# around.
room: { polygon: [[0, 0], [4.4, 0], [4.4, 4.4], [3.4, 4.4], [3.4, 1], [0, 1]] }
click: 0
pieces:
  sofa:
    # Two quarters of a disk, and between them a rectangle without half a disk.
    polygon: [[-0.6366, -0.98], [0.6366, -0.98, 0.4142], [1.6166, 0], [0.6566, 0, -1],
      [-0.6566, 0], [-1.6166, 0, 0.4142]]
    places: [[1.7, 0.99]]
    color: red
goals: [{ in: { rect: [1, 3.3332], at: [3.4, 1.0668] } }]
solution:
  - sofa: [2.7734, 0.99]
  - sofa: [2.7831, 1.1005, 10]
  - sofa: [2.8118, 1.2077, 20]
  - sofa: [2.8587, 1.3083, 30]
  - sofa: [2.9223, 1.3992, 40]
  - sofa: [3.0008, 1.4777, 50]
  - sofa: [3.0917, 1.5413, 60]
  - sofa: [3.1923, 1.5882, 70]
  - sofa: [3.2995, 1.6169, 80]
  - sofa: [3.41, 1.6266, 90]
  - sofa: [3.41, 2.7334, 90]
`;export{n as default};
