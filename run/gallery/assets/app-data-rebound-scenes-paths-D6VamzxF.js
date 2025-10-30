const e=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: circle
title: The circle
group: paths
task: >-
  Each ball passes the middle at the same distance after every bounce, so a round hole stays
  empty.
order: 20
maker: billiards
params: { table: circle, balls: 40, spread: 12, radius: 0.8 }
physics: { bounce: 1, cushion: 1, friction: 0, board: 0 }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.05]
first: { angle: 50, speed: 1.5 }
look: { ground: plain, trails: 12, colors: mirage }
`,n=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: diamond
title: Walls that bulge in
group: paths
task: >-
  Each bounce off a wall that bulges in spreads the balls a little more.
order: 70
maker: billiards
params: { table: pinched, balls: 60, spread: 2, radius: 0.8 }
physics: { bounce: 1, cushion: 1, friction: 0, board: 0 }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.05]
first: { angle: 25, speed: 1.5 }
look: { ground: plain, trails: 4, colors: aurora }
`,s=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: ellipse
title: Two foci
group: paths
task: >-
  All balls start at one focus of the ellipse. After a bounce all of them meet at the other
  one, and so on forever.
order: 30
maker: billiards
params: { table: ellipse, balls: 60, spread: 360, radius: 0.8 }
physics: { bounce: 1, cushion: 1, friction: 0, board: 0 }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.05]
first: { angle: 0, speed: 1.2 }
look: { ground: plain, trails: 1.5, colors: sunset }
`,a=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: mushroom
title: Mushroom
group: paths
task: >-
  Some balls stay in the cap forever and keep to their pattern. Those that find the stem
  lose it.
order: 50
maker: billiards
params: { table: mushroom, balls: 40, spread: 20, radius: 0.8 }
physics: { bounce: 1, cushion: 1, friction: 0, board: 0 }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.05]
first: { angle: 60, speed: 1.5 }
look: { ground: plain, trails: 8, colors: candy }
`,o=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: post
title: The post
group: paths
task: >-
  On an empty rectangle the balls would stay side by side. The round post throws them apart.
order: 60
maker: billiards
params: { table: rectangle, balls: 60, spread: 3, radius: 0.8, post: 20 }
physics: { bounce: 1, cushion: 1, friction: 0, board: 0 }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.05]
first: { angle: 20, speed: 1.5 }
look: { ground: plain, trails: 4, colors: mirage }
`,r=`# yaml-language-server: $schema=../../../../../docs/schemas/rebound-scene.schema.json
id: stadium
title: Stadium
group: paths
task: >-
  Two half circles with a straight part between them. Balls that start almost alike are soon
  all over the table.
order: 40
maker: billiards
params: { table: stadium, balls: 60, spread: 2, radius: 0.8 }
physics: { bounce: 1, cushion: 1, friction: 0, board: 0 }
experiment:
  cushion: [0, 1]
  friction: [0, 1]
  board: [0, 0.05]
first: { angle: 35, speed: 1.5 }
look: { ground: plain, trails: 4, colors: peacock }
`;export{r as _,o as a,a as b,s as c,n as d,e};
