const e=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: echo
title: The echo
group: guns
task: >-
  The bullets bounce off the round wall, and their ways crowd along a bright curve. Move the
  gun and the curve moves with it.
order: 3
maker: guns
params: { turn: 137.5, rate: 30, speed: 0.6, radius: 0.5, aside: 60, bounces: 7 }
first: { angle: 0 }
look: { ground: plain, trails: 4 }
`,n=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: gun-bars
title: "A gun: gone at the border"
group: guns
task: >-
  This one shoots small bars, which spin once they have hit something. They are gone when they
  touch a wall. Push all pieces into the pockets on the other side.
order: 30
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.05 }
  steel: { density: 3 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.6, friction: 0.2 }
  - { between: [wood, wall], bounce: 0.5, friction: 0.2 }
  - { between: [wood, steel], bounce: 0.4, friction: 0.3 }
  - { between: [steel, wall], bounce: 0, friction: 0 }
  - { between: [steel, steel], through: true }
pieces:
  square: { rect: [9, 9], round: 0.8, places: [[70, 55], [100, 20, 30]], color: red }
  triangle:
    polygon: [[-6, -3.5], [6, -3.5], [0, 7]]
    round: 0.8
    places: [[85, 38, 15], [118, 60, 190]]
    color: blue
  hexagon:
    polygon: [[5.5, 0], [2.75, 4.8], [-2.75, 4.8], [-5.5, 0], [-2.75, -4.8], [2.75, -4.8]]
    round: 0.6
    places: [[105, 45]]
    color: green
  half: { polygon: [[-6, 0], [6, 0, 1]], places: [[68, 22]], color: purple }
pockets:
  - { disk: 11, at: [160, 0] }
  - { disk: 13, at: [160, 40] }
  - { disk: 11, at: [160, 80] }
clear: [square, triangle, hexagon, half]
guns:
  - at: [5, 40]
    bullets:
      bar: { rect: [5, 1.6], material: steel, color: yellow, most: 24 }
    speed: 4
    rate: 8
    gone: { after: 4, touch: true }
experiment:
  bounce: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
  rate: [0.5, 20]
`,o=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: gun-bounce
title: "A gun: gone soon after a hit"
group: guns
task: >-
  Point at a piece and hold. The bullets bounce off the walls, so they come around corners. Half
  a second after one has hit a piece it is gone, and so is one that has hit nothing in three
  seconds.
order: 20
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.05 }
  steel: { density: 4 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.6, friction: 0.2 }
  - { between: [wood, wall], bounce: 0.5, friction: 0.2 }
  - { between: [wood, steel], bounce: 0.6, friction: 0.2 }
  - { between: [steel, wall], bounce: 0.95, friction: 0 }
  - { between: [steel, steel], bounce: 0.9, friction: 0 }
pieces:
  shield: { rect: [6, 44], places: [[57, 18]], fixed: true, material: wall }
  square: { rect: [9, 9], round: 0.8, places: [[80, 60], [100, 20, 30]], color: red }
  triangle:
    polygon: [[-6, -3.5], [6, -3.5], [0, 7]]
    round: 0.8
    places: [[85, 38, 15], [118, 60, 190]]
    color: blue
  hexagon:
    polygon: [[5.5, 0], [2.75, 4.8], [-2.75, 4.8], [-5.5, 0], [-2.75, -4.8], [2.75, -4.8]]
    round: 0.6
    places: [[105, 45]]
    color: green
  half: { polygon: [[-6, 0], [6, 0, 1]], places: [[78, 22]], color: purple }
guns:
  - at: [3, 40]
    bullets:
      ball: { disk: 1.2, material: steel, most: 40 }
    speed: 4
    rate: 10
    gone: { after: 3, hit: 0.5 }
experiment:
  bounce: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
  rate: [0.5, 20]
`,t=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: gun-energy
title: A gun with energy
group: guns
task: >-
  Push all pieces into the pockets on the other side. Each shot takes the energy that its bullet
  flies with, and the ring around the gun shows what is left. Shoot fast and seldom, or slowly
  and often, with small bullets or heavy ones.
order: 40
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.05 }
  steel: { density: 4 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.6, friction: 0.2 }
  - { between: [wood, wall], bounce: 0.5, friction: 0.2 }
  - { between: [wood, steel], bounce: 0.4, friction: 0.2 }
  - { between: [steel, wall], through: true }
  - { between: [steel, steel], through: true }
pieces:
  square: { rect: [9, 9], round: 0.8, places: [[70, 55], [100, 20, 30]], color: red }
  triangle:
    polygon: [[-6, -3.5], [6, -3.5], [0, 7]]
    round: 0.8
    places: [[85, 38, 15], [118, 60, 190]]
    color: blue
  hexagon:
    polygon: [[5.5, 0], [2.75, 4.8], [-2.75, 4.8], [-5.5, 0], [-2.75, -4.8], [2.75, -4.8]]
    round: 0.6
    places: [[105, 45]]
    color: green
  half: { polygon: [[-6, 0], [6, 0, 1]], places: [[68, 22]], color: purple }
pockets:
  - { disk: 11, at: [160, 0] }
  - { disk: 13, at: [160, 40] }
  - { disk: 11, at: [160, 80] }
clear: [square, triangle, hexagon, half]
guns:
  - at: [-5, 40]
    bullets:
      small: { disk: 1.2, material: steel, most: 40 }
      heavy: { disk: 2.4, material: steel, most: 12 }
    speed: [1.5, 6]
    rate: 8
    # A heavy bullet at the fastest takes four.
    energy: { fill: 3, hold: 6 }
    gone: { after: 4 }
experiment:
  bounce: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
  rate: [0.5, 20]
  fill: [0.2, 10]
`,s=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: gun
title: "A gun: out through the border"
group: guns
task: >-
  Point at a piece and hold. Push all of them into the pockets on the other side. The walls hold
  the pieces and let the bullets through.
order: 10
unit: 0.01
room: { rect: [160, 80] }
materials:
  wood: { board: 0.05 }
  steel: { density: 4 }
  wall: {}
walls: wall
meets:
  - { between: [wood, wood], bounce: 0.6, friction: 0.2 }
  - { between: [wood, wall], bounce: 0.5, friction: 0.2 }
  - { between: [wood, steel], bounce: 0.4, friction: 0.2 }
  - { between: [steel, wall], through: true }
  - { between: [steel, steel], through: true }
pieces:
  square: { rect: [9, 9], round: 0.8, places: [[70, 55], [100, 20, 30]], color: red }
  triangle:
    polygon: [[-6, -3.5], [6, -3.5], [0, 7]]
    round: 0.8
    places: [[85, 38, 15], [118, 60, 190]]
    color: blue
  hexagon:
    polygon: [[5.5, 0], [2.75, 4.8], [-2.75, 4.8], [-5.5, 0], [-2.75, -4.8], [2.75, -4.8]]
    round: 0.6
    places: [[105, 45]]
    color: green
  half: { polygon: [[-6, 0], [6, 0, 1]], places: [[68, 22]], color: purple }
pockets:
  - { disk: 11, at: [160, 0] }
  - { disk: 13, at: [160, 40] }
  - { disk: 11, at: [160, 80] }
clear: [square, triangle, hexagon, half]
guns:
  - at: [-5, 40]
    bullets:
      ball: { disk: 1.2, material: steel, most: 40 }
    speed: 5
    rate: 12
    gone: { after: 4 }
experiment:
  bounce: [0, 1]
  friction: [0, 1]
  board: [0, 0.3]
  rate: [0.5, 20]
`,a=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: making-room
title: Making room
group: guns
task: >-
  Each bullet gives a star a small push. All of them together drive the rings outward.
order: 4
maker: guns
params: { turn: 137.5, rate: 30, speed: 1, radius: 1, rings: 3, shape: star }
first: { angle: 0 }
experiment: { bounce: [0, 1], friction: [0, 1], board: [0, 0.2] }
look: { ground: plain }
`,r=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: spiral-arms
title: Spiral arms
group: guns
task: >-
  At a turn of 72 degrees there would be five straight spokes. One degree more bends them into
  arms. Set Turn to 72, and then to 74.
order: 2
maker: guns
params: { turn: 73, rate: 60, speed: 0.5, radius: 1.2 }
first: { angle: 0 }
look: { ground: plain, trails: 0.3 }
`,l=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: sunflower
title: Sunflower
group: guns
task: >-
  The gun turns by the same angle after each shot, and that is all. Change Turn a little and
  see what becomes of the flower.
order: 1
maker: guns
params: { turn: 137.5, rate: 30, speed: 0.2, slowing: 70, radius: 3 }
first: { angle: 0 }
look: { ground: plain, colors: sunset }
`;export{l as _,r as a,a as b,s as c,t as d,o as e,n as f,e as g};
