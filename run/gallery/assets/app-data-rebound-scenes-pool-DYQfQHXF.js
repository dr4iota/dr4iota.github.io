const e=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: any-shape
title: Pool with any shape
group: pool
task: >-
  Pocket everything but the white disk. A pocket takes a piece when its middle comes in. If it
  takes the white disk, tap in the zone on the left to put it down again.
order: 20
unit: 0.01
room: { rect: [160, 80] }
loading: { rect: [40, 80] }
materials:
  wood: { board: 0.03 }
  cushion: {}
walls: cushion
meets:
  - { between: [wood, wood], bounce: 0.85, friction: 0.1 }
  - { between: [wood, cushion], bounce: 0.8, friction: 0.15 }
pieces:
  white: { disk: 4, places: [[30, 40]], struck: true, color: white }
  square: { rect: [9, 9], round: 0.8, places: [[92, 35.5]], color: red }
  triangle:
    polygon: [[-6, -3.5], [6, -3.5], [0, 7]]
    round: 0.8
    places: [[112, 53, 15], [112, 24, 190]]
    color: blue
  hexagon:
    polygon: [[5.5, 0], [2.75, 4.8], [-2.75, 4.8], [-5.5, 0], [-2.75, -4.8], [2.75, -4.8]]
    round: 0.6
    places: [[128, 40]]
    color: green
  half: { polygon: [[-6, 0], [6, 0, 1]], places: [[110, 37]], color: purple }
  lens: { polygon: [[-7, 0, 0.5], [7, 0, 0.5]], places: [[96, 60, 70]], color: teal }
  corner:
    polygon: [[0, 0], [12, 0], [12, 4], [4, 4], [4, 12], [0, 12]]
    round: 0.5
    places: [[90, 12]]
    color: yellow
pockets:
  - { disk: 9, at: [0, 0] }
  - { disk: 7.5, at: [80, 0] }
  - { disk: 9, at: [160, 0] }
  - { disk: 9, at: [0, 80] }
  - { disk: 7.5, at: [80, 80] }
  - { disk: 9, at: [160, 80] }
clear: [square, triangle, hexagon, half, lens, corner]
shot: { speed: 5 }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,n=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: bars
title: Bars that spin
group: pool
task: >-
  Take the orange bar by its end and the shot spins it; by its middle, and it goes straight on.
  The end of a spinning bar can hit the next one harder than the bar itself moves.
order: 100
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.04 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.85, friction: 0.1 }
  - { between: [wood, wall], bounce: 0.8, friction: 0.1 }
pieces:
  white: { disk: 4, places: [[25, 40]], struck: true, color: white }
  orange:
    rect: [30, 5]
    round: 1
    places: [[35, 60]]
    struck: true
    color: orange
  bar:
    rect: [5, 30]
    round: 1
    places: [[70, 25], [90, 10], [90, 45], [110, 25], [135, 5, 20]]
shot: { speed: 5, spin: true }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,o=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: blocks
title: Blocks
group: pool
task: >-
  Every piece is a square block. Break the wall. Take the white block by a corner to spin it.
  Blocks that meet side to side touch at two corners at once, and one that comes to a wall of
  the room askew lands flat.
order: 90
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.12 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.4, friction: 0.3 }
  - { between: [wood, wall], bounce: 0.3, friction: 0.3 }
pieces:
  white: { rect: [10, 10], round: 0.6, places: [[20, 35]], struck: true, color: white }
  block:
    rect: [10, 10]
    round: 0.6
    places:
      - [100, 15]
      - [100, 25]
      - [100, 35]
      - [100, 45]
      - [100, 55]
      - [110, 20]
      - [110, 30]
      - [110, 40]
      - [110, 50]
shot: { speed: 5, spin: true }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,t=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: heavy-and-light
title: Heavy and light
group: pool
task: >-
  The two disks at the left can both be struck. The blue one is eight times as heavy as a white
  one of the same size, and rough. See how each breaks the group.
order: 50
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.08 }
  lead: { board: 0.08, density: 8 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.85, friction: 0.1 }
  - { between: [lead, wood], bounce: 0.6, friction: 0.5 }
  - { between: [lead, lead], bounce: 0.3, friction: 0.5 }
  - { between: [wood, wall], bounce: 0.8, friction: 0.2 }
  - { between: [lead, wall], bounce: 0.4, friction: 0.5 }
pieces:
  white: { disk: 5, places: [[25, 25]], struck: true, color: white }
  blue: { disk: 5, places: [[25, 55]], struck: true, color: blue, material: lead }
  small: { disk: 3, places: [[100, 40], [106, 43.5], [106, 36.5], [112, 40]], color: yellow }
  large: { disk: 8, places: [[125, 62], [125, 18]], color: orange }
shot: { speed: 4 }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,s=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: honeycomb
title: Honeycomb
group: pool
task: >-
  Hexagons fill the wall without gaps, and no straight line runs through it. Is it harder to
  break than one of squares?
order: 70
maker: corners
params: { columns: 5, rows: 6, shape: hexagon, radius: 7 }
experiment: { bounce: [0.5, 1], cushion: [0, 1], friction: [0, 1], board: [0, 0.3] }
`,a=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: no-loss
title: Nothing is lost
group: pool
task: >-
  No friction at all, and every bounce gives back all that it takes. After one shot the pieces
  go on forever, and hand their speed and spin on to each other.
order: 110
unit: 0.01
room: { polygon: [[0, 0], [120, 0, 0.4], [120, 80], [0, 80, 0.4]] }
materials: { steel: {} }
walls: steel
meets: [{ between: [steel, steel], bounce: 1, friction: 0 }]
pieces:
  white: { disk: 5, places: [[15, 40]], struck: true, color: white }
  bar: { rect: [26, 5], places: [[50, 50], [50, 25]], color: orange }
  square: { rect: [11, 11], places: [[90, 35, 30]], color: blue }
  triangle: { polygon: [[-7, -4], [7, -4], [0, 8]], places: [[110, 65], [112, 15]], color: red }
shot: { speed: 2 }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.1]
`,r=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: off-the-wall
title: Off the wall
group: pool
task: The block is in the way. Hit the red disk by way of a wall, into the pocket.
order: 30
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.05 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.9, friction: 0.05 }
  - { between: [wood, wall], bounce: 0.9, friction: 0.05 }
pieces:
  white: { disk: 4, places: [[25, 40]], struck: true, color: white }
  red: { disk: 4, places: [[125, 40]], color: red }
  block: { rect: [10, 40], places: [[75, 20]], fixed: true, material: wall }
pockets: [{ disk: 9, at: [160, 0] }, { disk: 9, at: [160, 80] }]
clear: [red]
shot: { speed: 5, bounces: 2 }
loading: { rect: [60, 80] }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,i=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: round-corners
title: Round ends
group: pool
task: >-
  The ends are half circles, and a shot along the wall goes around them. Take all three green
  disks to the pocket in the middle.
order: 40
unit: 0.01
room: { polygon: [[40, 0], [140, 0, 1], [140, 80], [40, 80, 1]] }
loading: { rect: [20, 80], at: [40, 0] }
materials:
  wood: { board: 0.03 }
  rubber: {}
walls: rubber
meets:
  - { between: [wood, wood], bounce: 0.9, friction: 0.1 }
  - { between: [wood, rubber], bounce: 0.85, friction: 0.05 }
pieces:
  white: { disk: 3.5, places: [[50, 40]], struck: true, color: white }
  green: { disk: 3.5, places: [[140, 25], [150, 40], [140, 55]], color: green }
  peg:
    disk: 2
    places: [[70, 20], [70, 60], [110, 20], [110, 60]]
    fixed: true
    material: rubber
  bar: { rect: [4, 20], round: 2, places: [[108, 30]], fixed: true, material: rubber }
pockets: [{ disk: 6, at: [90, 40] }]
clear: [green]
shot: { speed: 4, bounces: 2 }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,c=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: six-pocket
title: Six-pocket pool
group: pool
task: >-
  Pocket all fifteen balls by shots of the white one. If a pocket takes that, tap in the zone
  on the left to put it down again.
order: 10
maker: billiards
params: { table: pool, rack: 5 }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
`,l=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: stars
title: A field of stars
group: pool
task: >-
  The stars catch each other by their points, so one hit sets most of the field turning.
order: 80
maker: corners
params: { columns: 4, rows: 5, shape: star, radius: 9, gap: 1, weight: 2 }
experiment: { bounce: [0.5, 1], cushion: [0, 1], friction: [0, 1], board: [0, 0.3] }
`,d=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: wall
title: The wall
group: pool
task: >-
  Break the wall. Take the white disk beside its middle and the shot spins it. Build a thicker
  wall, or make the disk lighter, and see how far it gets.
order: 60
maker: corners
params: { columns: 4, rows: 6, shape: square, radius: 8 }
experiment: { bounce: [0.5, 1], cushion: [0, 1], friction: [0, 1], board: [0, 0.3] }
`;export{d as _,l as a,c as b,i as c,r as d,a as e,s as f,t as g,o as h,n as i,e as j};
