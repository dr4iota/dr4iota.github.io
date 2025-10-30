const e=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: all-speeds
title: All speeds
group: gas
task: >-
  All pieces begin with the same speed. A few hits later some are fast, some hardly move, and
  the bars follow a curve that never changes again.
order: 5
maker: gas
params: { pieces: 150, radius: 1.8 }
experiment:
  bounce: [0.5, 1]
  cushion: [0.5, 1]
  friction: [0, 0.5]
  board: [0, 0.05]
first: { angle: 0, speed: 1 }
look: { ground: plain, trails: 0.5, by: speed, speeds: true }
`,n=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: clumps
title: Clumps
group: gas
task: >-
  Each hit takes a little speed away. Where pieces are close they hit more often, slow down
  and stay, so clumps grow.
order: 40
maker: gas
params: { pieces: 150, radius: 2.5 }
physics: { bounce: 0.7, cushion: 1 }
experiment:
  bounce: [0.5, 1]
  cushion: [0.5, 1]
  friction: [0, 0.5]
  board: [0, 0.05]
first: { angle: 0, speed: 1.5 }
look: { ground: plain, trails: 0.8, colors: peacock }
`,s=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: door
title: The door
group: gas
task: >-
  All pieces start in the left room. They find the door by chance, and in the end each room
  has about half of them.
order: 20
maker: gas
params: { pieces: 90, radius: 2.2, wall: 80, start: left }
experiment:
  bounce: [0.5, 1]
  cushion: [0.5, 1]
  friction: [0, 0.5]
  board: [0, 0.05]
first: { angle: 0, speed: 1.2 }
look: { ground: plain, trails: 0.3 }
`,a=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: heavy-disk
title: The heavy disk
group: gas
task: >-
  Small pieces hit the large disk from all sides, and it wanders without a plan. Its trail
  shows where it has been.
order: 30
maker: gas
params: { pieces: 90, radius: 1.5, heavy: 12, room: square }
experiment:
  bounce: [0.5, 1]
  cushion: [0.5, 1]
  friction: [0, 0.5]
  board: [0, 0.05]
first: { angle: 0, speed: 1.5 }
look: { ground: plain, trails: 40, trailing: [heavy] }
`,o=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: mixing
title: Red and blue
group: gas
task: >-
  Blue pieces on the left and red ones on the right. Nothing pushes them to mix, and they
  do.
order: 10
maker: gas
params: { pieces: 100, radius: 2.5 }
experiment:
  bounce: [0.5, 1]
  cushion: [0.5, 1]
  friction: [0, 0.5]
  board: [0, 0.05]
first: { angle: 0, speed: 0.8 }
look: { ground: plain, trails: 0.4 }
`;export{o as _,a,s as b,n as c,e as d};
