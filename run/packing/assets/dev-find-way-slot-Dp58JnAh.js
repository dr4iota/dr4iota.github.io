const e=`# yaml-language-server: $schema=../../../../../docs/schemas/nesting-level.schema.json
id: dev-find-way-slot
title: Into the slot
game: find-way
stage: dev
task: Slide the long bar into the slot.
order: 20
room: { rect: [100, 130] }
pieces:
  block: { rect: [42, 60], places: [[0, 70], [58, 70]], fixed: true }
  # It just goes into the slot, once it is turned.
  bar: { rect: [60, 14.5], places: [[20, 8]] }
  square: { rect: [20, 20], places: [[12, 40], [68, 42]] }
  disk: { disk: 9, places: [[50, 50]] }
goals: [{ in: { rect: [20, 61], at: [40, 69] }, pieces: [bar] }]
solution:
  - disk: [90, 10]
  - bar: [57.25, 5, 90]
  # Higher than it can go.
  - bar: [57.25, 75, 90]
`;export{e as default};
