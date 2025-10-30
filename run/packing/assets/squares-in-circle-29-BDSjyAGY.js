const n=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
# Written by apps/nesting-web/scripts/nesting-record-gen.mjs.
id: squares-in-circle-29
title: Twenty-nine in a circle
game: squares-in-circle
click: 0
task: Fit the twenty-nine squares into the circle. They do not all line up.
about: >-
  Milan Kovacic found this circle in 2026, the smallest known for twenty-nine squares.
order: 29
# The places are from Packing Arena data, CC BY 4.0:
# https://github.com/Darkstorme697/PackingArena-Verify/blob/main/data/records/squincir/29.json
room: { disk: 1 }
loading: everywhere
margin: 0.001
pieces:
  square:
    polygon:
      - [0, 0]
      - [0.29471585, 0]
      - [0.29471585, 0.29471585]
      - [0, 0.29471585]
    count: 29
goals: [{ in: room }]
solution:
  - square 1: [-0.14677939, -0.98899687, 0]
  - square 2: [-0.4603511, -0.88773694, 354.79173055]
  - square 3: [0.14793646, -0.89669333, 0]
  - square 4: [-0.73295524, -0.68027687, 4.71006959]
  - square 5: [0.46166227, -0.63122658, 355.32075673]
  - square 6: [-0.15091181, -0.62000546, 354.79173055]
  - square 7: [-0.44441087, -0.59325224, 354.79173055]
  - square 8: [0.16934046, -0.60197748, 0]
  - square 9: [-0.91664727, -0.39969712, 4.71006959]
  - square 10: [0.63383238, -0.34961733, 355.32075673]
  - square 11: [-0.27044, -0.31317246, 0]
  - square 12: [0.31899171, -0.28179474, 350.04287371]
  - square 13: [0.02427586, -0.30726163, 0]
  - square 14: [-0.5466518, -0.34836924, 20.6507124]
  - square 15: [-0.95829142, -0.10741377, 4.71006959]
  - square 16: [0.6591224, -0.0559859, 355.32075673]
  - square 17: [-0.29638709, -0.01845661, 0]
  - square 18: [0.34447787, 0.01295395, 350.04287371]
  - square 19: [-0.00167124, -0.01254578, 0]
  - square 20: [-0.59059738, -0.04997947, 20.6507124]
  - square 21: [-0.71751517, 0.20813873, 37.54400788]
  - square 22: [0.46841404, 0.40623045, 324.68201778]
  - square 23: [-0.34747719, 0.23699404, 37.54400788]
  - square 24: [0.11080643, 0.41128778, 324.68201778]
  - square 25: [-0.18291569, 0.5065138, 324.68201778]
  - square 26: [-0.53996504, 0.46075826, 37.54400788]
  - square 27: [0.28118571, 0.65176301, 324.68201778]
  - square 28: [-0.38069188, 0.73715897, 324.68201778]
  - square 29: [-0.01253641, 0.74698902, 324.68201778]
`;export{n as default};
