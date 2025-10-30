const e=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: ice-crystal
title: Ice crystal
group: snowflakes
task: >-
  Six disks in one wedge, and the images of them in eleven more. Every hit happens twelve
  times at once.
order: 10
maker: kaleidoscope
params: { folds: 6, pieces: 6, radius: 4 }
experiment:
  bounce: [0.5, 1]
  board: [0, 0.05]
first: { angle: 20, speed: 0.6 }
look: { ground: plain, trails: 4, colors: mirage }
`,n=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: light-rays
title: Rays of light
group: snowflakes
task: >-
  Small balls that pass through each other, like rays of light, and leave all of their ways
  behind them.
order: 20
maker: kaleidoscope
params: { folds: 8, pieces: 3, radius: 0.5, meet: pass }
experiment:
  board: [0, 0.05]
first: { angle: 50, speed: 1 }
look: { ground: plain, trails: all, colors: sunset }
`,s=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: star-dance
title: Dance of the stars
group: snowflakes
task: >-
  Stars spin when their tips hit. Two of them that meet at a mirror are images of each
  other, so they turn in opposite ways.
order: 30
maker: kaleidoscope
params: { folds: 5, pieces: 4, radius: 9, shape: star }
experiment:
  bounce: [0.5, 1]
  board: [0, 0.05]
first: { angle: 80, speed: 0.5 }
look: { ground: plain, trails: 1.5, colors: candy }
`,a=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: triangles
title: Ring of triangles
group: snowflakes
task: >-
  A crowd of triangles around one middle. Slow time down to see their corners hit.
order: 40
maker: kaleidoscope
params: { folds: 4, pieces: 12, radius: 7, shape: triangle }
experiment:
  bounce: [0.5, 1]
  board: [0, 0.05]
first: { angle: 10, speed: 0.4 }
look: { ground: plain, trails: 0, colors: aurora }
`;export{a as _,s as a,n as b,e as c};
