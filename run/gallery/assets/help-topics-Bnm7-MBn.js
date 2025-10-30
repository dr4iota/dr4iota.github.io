const e={usage:`Collide and Rebound has two places to work: the picture, where you shoot, and the Controls pane, which
changes the scene.

### Shooting

- **Pull**: press anywhere on the picture, pull back and let go. The farther you pull, the
  faster the shot. A press on a piece takes that piece, and in some scenes the point where you
  take it counts: a hit beside the middle spins it.
- **Swipe**: swipe toward where the piece is to go, as fast as you want it to go.
- **Aim**: tap a target, or drag it to set it finely; then set the speed and press Shoot.
- **Streams**: point where to shoot and hold, or tap for single shots. A gun that turns by
  itself shoots on, and a touch points it anew.

With a keyboard, Tab goes to the picture. The arrows to the sides turn the shot or the gun, up
and down pull farther or less far or move the target, and with Shift all of them go finely.
Enter or Space makes the shot that you see, or begins one, and holds the trigger of a gun. N
takes the next piece that can be struck, and Escape gives a shot up.

The *Shooting* card has these ways and the guide line. In a scene in which nothing comes to
rest, touch the picture to take back the last shot and make a new one.

### Time

The *Time* slider goes from slow motion to four times as fast. The buttons beside it pause,
start the scene again and, where shots are made one by one, take back the last one.

### Changing the scene

- Sliders set how many balls there are, how far they spread, how large they are and so on, and
  the *Table* card has the tables.
- The *Physics* card has the numbers that a scene lets you try, such as the bounce and the
  friction. When every bounce there is 1 and every friction 0, nothing is lost.
- The *Look* card sets how long the trails are, the floor, and the colors: a palette goes from
  the first piece to the last, or with *By speed* from the slowest to the fastest.
- With many pieces that hit each other, the *Speeds* card shows how many of them are how fast.

**Reset** brings back the scene's own numbers and look.

### Saving a picture

*Export image…*, beside *Share*, stops the time and saves what you see, at the size of your
screen or larger.
`,essay:`## A Short History of Collisions

Two balls hit, and a moment later they fly apart. What decides how fast each of them goes,
and where to? The question sounds small. It took the best minds of the 17th century to
answer it, and the answer led to the laws of motion, to the idea of energy, to an
explanation of heat, and in the end to chaos. Every scene in this app is one of the stops on
that way.

### Seven Rules, Mostly Wrong

In 1644 the philosopher **René Descartes** printed seven rules for bodies that collide. He
had a good idea: that something in the world is passed on in a hit and never lost. But he
counted it without its direction, and so most of his rules are wrong. One of them says that
a small body can never move a larger one that is at rest, however fast it comes. Shoot at a
[heavy disk](?item=heavy-and-light) and watch it move.

In 1668 the Royal Society in London asked for something better, and three answers came in
within a few months. **John Wallis** treated bodies that stay together after the hit.
**Christopher Wren**, better known for St Paul's Cathedral, and **Christiaan Huygens**
treated those that bounce back without loss, and the two of them found the same law.

Huygens had the most beautiful argument. Let a man on a boat make two equal balls collide
with equal speeds, and take for granted that they bounce back as they came. Now look at the
same hit from the bank, while the boat goes by. From there one ball seems to rest and the
other to come twice as fast, and after the hit they have changed places. Nobody has done
anything new, and yet a second law of nature has come out of the first. That is why in [the
cradle](?item=cradle) the ball that comes stops, and the one that is hit leaves in its
place.

Huygens also saw that one more number is the same before and after such a hit: each mass
times the square of its speed, all added up. It took nearly two centuries until that number
was understood. Half of it is what we call the energy of motion, and [a gas without
loss](?item=no-loss) keeps it forever.

### How Much a Ball Bounces

Real balls lose something. **Isaac Newton** hung balls of several materials on long threads,
let them swing into each other, and measured how far they came back. In the *Principia* of
1687 he reports that they always part at the same share of the speed at which they met: for
glass, 15 parts in 16. That share is the *Bounce* on the *Physics* card, and the law is
still used for nearly everything that bounces in a computer game.

Billiards got a book of its own in 1835, by **Gaspard-Gustave de Coriolis**, who is
remembered today for the winds on a turning Earth. He worked out what a ball does when the
cue strikes it beside the middle, and what it does while it slides before it rolls. That
needs three dimensions, which this app does not have. But a hit beside the middle spins a
flat piece just the same: try [pieces of any shape](?item=any-shape).

### A Crowd of Collisions

What if there are too many balls to follow? In 1860 **James Clerk Maxwell** gave up
following them, and asked instead how many go how fast. The answer is a curve that every gas
comes to by itself, from any start, and you can see it happen in [All
speeds](?item=all-speeds). It was one of the first laws of physics that speaks about
chances.

**Ludwig Boltzmann** went on from there: he explained with collisions alone why [gases that
have mixed](?item=mixing) do not part again. Many of his colleagues did not believe in
molecules at all. Then in 1905 **Albert Einstein** showed how to see their hits, in the
trembling of [a larger grain](?item=heavy-disk) among them.

In 1957 **Berni Alder** and **Thomas Wainwright** let a computer go from hit to hit among a
few dozen to a few hundred hard balls that do nothing but bounce. To the surprise of many,
the balls settled into a crystal when they were packed closely enough, though nothing pulled
them together. Following colliding pieces by computer has been a way to do physics ever
since.

### A Table for Mathematicians

Take away all balls but one, let it lose nothing, and ask only where it goes. **George David
Birkhoff** made this a part of mathematics in the 1920s. On a smooth table that bulges
outward everywhere, he showed, there are always ways that close, with any number of bounces
from two up. On [the ellipse](?item=ellipse) and [the circle](?item=circle) every other way
is orderly too.

For a while order was all that was known. In 1970 **Yakov Sinai** put [a round
post](?item=post) on a table and proved that the ball then forgets where it came from. A few
years later **Leonid Bunimovich** found that no post is needed: two half circles joined by
straight lines, [the stadium](?item=stadium), do the same. And in 2001 he thought of [the
mushroom](?item=mushroom), where order and chaos share one table and never meet.

### Still Not Known

You might think that by now all is known about a ball on a table. But draw a triangle, and
ask whether some shot in it comes back to its start and repeats forever. If all angles are
below 90°, one does: **Giovanni Fagnano** knew it in 1775. For a right angle it is proved as
well. In 2009 **Richard Schwartz** proved it with the help of a computer for a widest angle
up to 100°, and since 2018 the limit stands a little above 112°. Whether it is so for all
the triangles beyond that, nobody knows.

So shoot, and look closely. There is still something to find.
`,about:`## Collide and Rebound: pieces that collide, live

Collide and Rebound (ιRebound) lets pieces run into each other and into the walls, and draws the
ways they go. It is one of the apps of the Math Art Gallery, beside Fantastic Fractals and
Tiling Kaleidoscope.

### What you can explore

- *Pool*: with fifteen balls and six pockets, or with blocks, stars and bars, which spin when
  they are hit beside the middle.
- *Paths*: a fan of balls that start almost alike, in rooms shaped as circles, ellipses,
  stadiums and mushrooms.
- *Snowflakes*: pieces between two mirrors, seen with all their images.
- *Chains*: a hit that runs from piece to piece.
- *Gases*: crowds of pieces that mix, push a heavy one about, or clump together.
- *Streams*: a gun that turns after each shot and draws spirals and sunflowers, or bullets
  that push the pieces where you want them.

### How you explore

Shoot by pulling back, by a swipe or at a target. The Controls pane changes the scene: how
many balls, which table, how much they bounce and rub. Many scenes make the same shot again
after each change, so you see at once what it does. The link of a scene holds its numbers, its
look and that shot, and shows others the same.

### Features

- Send a fan of balls across circles, ellipses, stadiums and mushrooms, and watch order turn into chaos.
- Play pool with fifteen balls, or with squares, bars and triangles.
- Let a gas mix, find a door or clump, and color each piece by its speed.
- Smash walls of blocks, and send a hit through a chain.
- Shoot by pulling back, by a swipe or at a target.
- Change the table, the bounce and the friction, and see the same shot again.
`};export{e as helpTopicBodies};
