const e=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: both-ways
title: Both ways around
group: chains
task: >-
  The first disk is thrown right across the ring, and the hit runs around it on both sides.
order: 50
maker: chains
params: { figure: ring, pieces: 20 }
first: { angle: 0, speed: 2 }
experiment: { bounce: [0, 1], cushion: [0, 1], board: [0, 0.1] }
look: { ground: plain, trails: 1, colors: peacock }
`,n=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: burst
title: The burst
group: chains
task: >-
  One disk hits 37 that touch. Those inside hardly move at first: the hit runs through them and
  throws off a few at the edge.
order: 40
maker: chains
params: { figure: hexagon, pieces: 37 }
first: { angle: 0, speed: 3 }
experiment: { bounce: [0, 1], cushion: [0, 1], board: [0, 0.1] }
look: { ground: plain, trails: 1.2, colors: candy }
`,s=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: cradle
title: A row that touches
group: chains
task: >-
  Nothing here loses speed. Hit the row straight from the left: only the last disk goes on, and
  it comes back.
order: 10
unit: 0.01
room: { rect: [160, 60] }
materials: { steel: {} }
walls: steel
meets: [{ between: [steel, steel], bounce: 1, friction: 0 }]
pieces:
  white: { disk: 4, places: [[30, 30]], struck: true, color: white }
  row: { disk: 4, places: [[80, 30], [88, 30], [96, 30], [104, 30], [112, 30]], color: blue }
shot: { speed: 2 }
experiment:
  bounce: [0, 1]
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.1]
`,o=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: two-by-two
title: Two in, two out
group: chains
task: >-
  Two disks hit the row, and two leave it at the other end. Try three, or as many as there are
  in the row.
order: 20
maker: chains
params: { figure: row, pieces: 7, strikers: 2 }
first: { angle: 0, speed: 1.5 }
experiment: { bounce: [0, 1], cushion: [0, 1], board: [0, 0.1] }
`,t=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: whip
title: The whip
group: chains
task: >-
  Each disk is a little smaller than the one before it. The hit gets faster from disk to disk,
  and the last one flies off like the end of a whip.
order: 30
maker: chains
params: { figure: row, pieces: 12, grown: 82, gap: 4 }
first: { angle: 0, speed: 0.8 }
experiment: { bounce: [0, 1], cushion: [0, 1], board: [0, 0.1] }
look: { trails: 1.5 }
`;export{t as _,o as a,s as b,n as c,e as d};
