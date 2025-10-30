const e=`## All speeds

At the start every piece has the same speed, 1 m/s. That lasts for a moment only. When two
pieces hit, one of them mostly gets faster and the other one slower, so after a few hits there
are all speeds from nearly none to two or three times the first one.

The hits never stop, and still the bars come to rest. Each piece changes its speed all the
time, but for each one that gets faster another one gets slower, and the shares stay the same.
The dashed curve is where they stay:

$$\\frac{2v}{u^2}\\, e^{-v^2/u^2}$$

Here $u$ is the root of the mean square of the speeds. In this gas nothing is lost, so $u$ is
still the 1 m/s of the start. Of all pieces 63% are slower than that, and only 2% are more than
twice as fast.

**James Clerk Maxwell** found this law in 1860 for the air around us, whose molecules fly at
about 500 m/s. They have a third direction to fly in, and so his curve starts a little flatter
than the one of a flat gas. It was one of the first laws of physics that are about chance: it
does not say what one piece does, only how many do what.

### Why a wet shirt is cold

In water too some molecules are much faster than the others. Those can leave, and the slow ones
stay behind. So what evaporates takes the heat with it, although nobody has sorted the
molecules.

**Try it:** shoot anew and watch the single high bar fall apart. Then lower the *Bounce* under
*Physics*: all speeds fall, and the curve is pushed together toward zero.
`,t=`## Pool with any shape

On a pool table every ball is round, so a hit always pushes it away from the point of contact,
through its middle. Here only the white disk is so simple. A push that goes past the middle of
a piece turns it, and the speed that goes into the spin is missing for the way to the pocket.

So the rule for a good shot is: draw a line from the pocket through the middle of the piece,
and hit the piece where that line comes out **at its back**. It works best if the side there is
square to the line. The blue triangles are easy when one of their sides looks toward you, and
hard when a corner does.

The yellow corner is a special case. Its middle, the point on which it would balance, does not
lie in the piece at all, but in the open notch. A pocket takes a piece when its middle comes
in, so the yellow one can go in while both of its arms are still outside.

**Try it:** pull the *Friction* slider under *Physics* to zero. Then a side can only be pushed
straight, and the pieces are easier to aim.
`,a=`## Bars

Hit a bar at its end, and one point of it does not move at all in the first moment: the far
part even goes backward while the bar as a whole goes on. For a thin bar that is hit at one
end, that point lies **two thirds** of the way to the other end.

It works the other way around too. If you hold a bat at one end and hit the ball at two
thirds of its length, your hands feel no kick. Players call it the sweet spot, and engineers
the *center of percussion*.

Here a bar that is hit at its end begins to turn about that point, and its end moves much
faster than its middle. That is why the end of a spinning bar can hit the next one so hard.

**Try it:** slow the time down and hit a standing bar near its upper end.
`,n=`## Blocks

For a smooth ball it only matters from which side it is hit. For a block it also matters
**where**. A push whose line goes through the middle moves it straight on. One that goes
past the middle also turns it, and the farther off the middle, the more.

Take a shot that hits the outer end of the pile. The end block spins off, its corner hits
the next one, and so on. A shot at the middle opens the pile like a door with two wings.

How hard it is to turn something depends on how far from the middle its mass lies. For a
square with the side $a$ it is $\\frac{1}{6} m a^2$, and for a bar of the length $L$ about
$\\frac{1}{12} m L^2$. A long bar is therefore hard to turn, but a push at its end also has a
long arm, and the arm wins.

**Try it:** take the white block by a corner and shoot. It spins on its way and meets the
pile corner first.
`,s=`## Both ways around

The first disk of the ring touches two neighbors, and both of them are behind it at an angle. It
squeezes through between them and keeps most of its speed, here about four fifths. The rest goes
into the ring, half of it up and half of it down.

A push goes on only along the line between two middles. In a ring that line turns a little from
disk to disk, so a part of the push goes outward each time. That is why every disk leaves the
ring outward, and why less and less of the push is left on the way around.

**Try it:** with fewer disks the ring bends more sharply at each one. Compare 12 disks with 24.
`,o=`## The burst

Thirty-seven disks lie as close as disks can lie, each one inside touching six others. One disk
hits the middle of a side, and the hit spreads from neighbor to neighbor.

The disks inside have others on all sides. They hand on what they get and hardly move at first.
Only at the edge is there nobody to hand it to, so that is where disks fly off: here four of
them, and the striker itself. For the first moments the other 33 only creep.

The figure is the same above and below, but the two halves do not fly alike. When one disk hits
two others at the same moment, the app takes the two hits one after the other, and the one that
comes first changes the second. A real rack of balls is no better: the smallest gap decides
which hit comes first. That is why no two breaks in pool are the same.

**Try it:** shoot once more yourself, a little beside the middle. One degree is enough, and
nine disks fly off in place of four.
`,h=`## The circle

A ball in a round table meets the wall at the same angle every time. All of its straight
ways are therefore equally long and equally far from the middle, and each one touches the
same smaller circle without going into it. That is the round hole that stays empty: every
ball has one of its own.

### Does it ever close?

From one bounce to the next the ball turns around the middle by a fixed angle.

- If that angle is a fraction of a full turn with whole numbers, such as $\\frac{2}{5}$, the
  way closes. After five bounces the ball is where it began and it has drawn a five-pointed
  star.
- If not, it never closes. The bounces come as close as you like to every point of the wall,
  and the ways fill the whole ring around the hole.

The fan here has both kinds, side by side, and you cannot see the difference. That is
typical of a table that keeps order: a ball that starts a little differently stays a little
different, and the distance between two balls grows slowly and evenly.

**Try it:** set *Trails* to *All* and *Balls in a shot* to 1, and pull at different angles
to look for stars. A way that meets the wall at 72° gives the five-pointed one, and at 36° a
pentagon.
`,i=`## Clumps

In the other gases a hit loses nothing. Here each one takes away some of the speed with
which two pieces come together, as it is with grains of sand.

At first the gas only gets slower, everywhere alike. But suppose that by chance there are a
few more pieces in one place. They hit each other more often there, so they lose more speed
there. The slow ones do not leave, and the fast ones that come in are slowed down too. So
the place gets more crowded still, and more hits happen in it. Small differences grow into
**clumps** with empty space between them.

It is the opposite of what a gas does that loses nothing: there every crowd spreads out
again. Physicists found the clumps in the early 1990s when they first followed such gases on
computers. Grains that lose speed at their hits are in a sandstorm, in an avalanche and in
the rings of Saturn.

**Try it:** set *Bounce* to 1 on the *Physics* card and the clumps never come. Then try 0.5.
`,r=`## The cradle

Five disks in a row, and a sixth that hits the first one. It stops, the middle ones stay
where they are, and the last one flies off as fast as the white one came.

Follow the hit from disk to disk. Two equal disks swap their speeds in a straight hit, so
the first gives its speed to the second, stops, and the second gives it to the third. It
runs through the row in no time, until the last one has nobody to give it to.

The rules of energy and momentum alone would allow other endings, with several disks that
leave at different speeds. That it is always the last one, and one alone, comes from the
hits being **one after the other**, each between two disks. If two came together, two would
leave at the other end, for the same reason.

Newton's cradle is the toy with balls on strings that does this. It is not by Newton: he
wrote about the experiments of others with such balls, **Edme Mariotte** among them, in the
*Principia*.

**Try it:** lower *Bounce* on the *Physics* card. Now a part of the speed stays in each disk
and the whole row begins to move.
`,l=`## Walls that bulge in

All four walls are arcs that bulge into the table. A straight fan becomes wider at each of
them, as light does from the back of a spoon, and no wall ever brings it together again.

So the angle between two neighbors grows by some factor at every bounce, and factors
multiply. If a bounce makes it twice as wide, ten bounces make it a thousand times as wide.
Mathematicians measure this by the **Lyapunov exponent**: the average rate of the growth. It
is zero on a circle, where the balls part slowly and evenly, and above zero here.

The stadium is chaotic too, and yet no part of its wall bulges in. It took until the 1970s
before anybody found that this is possible. A wall that bulges in is the older way, and the
surer one.

**Try it:** slow the time down and count the bounces until the fan has lost its shape. Then
make the spread ten times smaller. It takes only a few more bounces, not ten times as many.
`,d=`## The door

All the pieces begin in the left room. No piece looks for the door, but some go through it
by chance, and at first many more go out than come back, since the other room is empty. When
both rooms have the same number, as many come as go, and it stays like this.

It does not stay exactly like this. With 90 pieces there are 45 in each room on average, and
you will mostly count between 40 and 50. In general the number is off by about half the
square root of the number of pieces. For 90 that is 5, more than a tenth of the 45. For the
air in a room, with its $10^{27}$ molecules or so, the same rule gives a part in many
millions of millions, and nobody has ever felt it.

Could all of them come back to the left by chance? Yes. The odds are 1 to $2^{90}$, which
has 28 digits. With as many tries as there have been seconds since the beginning of the
universe, you would still have almost no hope.

**Try it:** make the door smaller, or the pieces larger, and see how much longer it takes.
Then try two pieces: they are both on the left for a quarter of the time.
`,c=`## The echo

The gun stands beside the middle of a round room and shoots in all directions. The bullets
bounce off the wall, and there are bright curves along which many of their ways crowd together.
Such a curve is called a **caustic**.

You know one from the breakfast table. Light that falls into a cup and is thrown back by its
round side draws a bright line with a point on the coffee. When the light comes from far away
the curve is a part of a *nephroid*, "the kidney". When it comes from a point on the edge of the
cup it is a *cardioid*, "the heart".

Move the gun and the curve moves with it. In the middle there is no curve at all: every bullet
hits the wall straight and comes back to the gun, all of them after the same time.

**Try it:** set *Off center* to 90 cm, close to the wall, and look for the heart.
`,m=`## Two foci

An ellipse has two special points, its **foci**. Whatever goes out from one of them in a
straight line and bounces off the wall goes through the other one. And all the ways between
the two are equally long, so balls that start together at one focus with the same speed do
not only pass through the other: they arrive there at the same moment.

Some whispering galleries work like this. Under an oval dome a word spoken quietly at one
focus is heard at the other one, across the hall, because all of the sound meets there
again.

### What happens then

The balls go on to the first focus, then back again, and at each pass their ways lie closer
to the long axis. In the end all of them go back and forth along it. The balls have a size
and the wall is made of 64 arcs, so they miss each other by a little here, and after some
bounces you can see it.

### Ways beside the foci

A ball that does not go through a focus never will.

- If it crosses the long axis outside the two foci, all of its ways touch a smaller ellipse
  with the same foci.
- If it crosses between them, they touch a hyperbola with these foci, and the ball stays
  between its two branches.

So an ellipse keeps order as a circle does. A conjecture named after **George Birkhoff**
says that no other smooth oval does. It is proved for some kinds of ovals, but not for all
of them.

**Try it:** open the featured *Whispering gallery*, where a narrow fan leaves the focus.
`,f=`## Gone at the border

These bullets are small bars, and they fly with their short side first. One that hits a side
squarely pushes with all its mass. One that hits a slanted side is thrown into a spin, and then
it counts for less.

How much less? If a thin bar is hit across its very end, the end gives way as if the bar had
only **a quarter** of its mass. The rest of it hardly takes part, and it turns around its other
half. That is why a hammer has its weight in the head and not in the handle.

Bullets that are gone at the wall cannot come back, so there is no second chance here. The
three pockets are all on the far side.

**Try it:** set *Shots a second* low and send single bars at a blue triangle. It turns to the
left or to the right, and that depends only on which side of its middle the push goes past.
`,u=`## Around the corner

The shield hides some of the pieces, but the bullets bounce off the walls. To hit something by
way of a wall, point at its **mirror image**. Think of the wall as a mirror and look for the
piece behind it, just as far from the wall as the real one is in front of it. A straight line
to the image is folded by the wall into the right path.

**Heron of Alexandria** used this trick two thousand years ago. It also shows that the way by
the wall is the shortest one that touches the wall, since a straight line is the shortest way
to the image.

The walls here give back 95% of the speed that goes into them. So the bullets leave a little
flatter than they came, and you have to aim a little short of the image.

**Try it:** hit the purple half disk behind the shield by way of the lower wall.
`,w=`## Energy for the shots

Each bullet takes the energy with which it flies, and the gun gets it back only little by
little. What do you do with it: many light bullets, or a few heavy ones? Fast or slow?

What moves a block is not the energy of a bullet but its **momentum**, mass times speed. A
bullet with the mass $m$ and the energy $E$ has the momentum

$$\\sqrt{2 m E}.$$

So for the same energy a heavy bullet pushes more: one with four times the mass twice as
much.

### Slow or fast?

Half the speed takes only a quarter of the energy, and still has half the momentum. So four
slow shots push twice as much as a fast one, for the same price. But there is a catch. The
floor stops a piece after a distance that grows with the **square** of its speed, so a push
half as strong moves it only a quarter as far, and four of them, one after the other, no
farther than the one. The slow shots win only if they follow each other so quickly that the
piece is still moving when the next one comes.

**Try it:** clear the table once with heavy bullets and once with small ones, and see which
takes less time.
`,g=`## Out through the border

A bullet has less than a quarter of the mass of the red square. Still, one that hits it in the
middle sends it off at more than 1 m/s, and that is enough to slide most of the way across the
board.

A stream of bullets pushes like a jet of water. The faster a piece already goes, the slower the
bullets come at it, and the less often. So each one adds less than the one before, and the
piece comes near the speed of the bullets but never beyond it.

The bullets are not in each other's way, and the walls let them through. In this scene that is
a part of the rules: materials can be told to *pass through* each other. The pieces are held by
the same walls.

**Try it:** shoot at a corner of a square, and it spins away. Shoot at the middle of a side,
and it goes where you point.
`,b=`## Heavy and light

The blue disk is as large as the white one and eight times as heavy. In a straight hit that
loses nothing, the disk that is hit leaves with the speed

$$\\frac{2 m}{m + M}\\, v,$$

where $m$ is the mass of the one that comes with the speed $v$, and $M$ of the one that is
hit.

- If they weigh the same, that is $v$: they swap their speeds, and the first one stops.
- If the first one is much heavier, it is nearly $2v$: **a light disk can leave twice as
  fast** as the heavy one came, and the heavy one goes on almost as before. The blue disk
  does it to the yellow ones.
- If the first one is much lighter, it is nearly nothing. It bounces back, as from a wall.

These hits do lose something, more for the rough blue disk than for the others, so all
speeds are a little below that.

A tennis ball on top of a basketball shows the same: drop both, and the small one jumps far
higher than it fell.

**Try it:** set *Bounce* to 0 on the *Physics* card. Then two disks leave a straight hit
together, at the same speed.
`,y=`## The heavy disk

In 1827 the botanist **Robert Brown** saw under his microscope that tiny grains from pollen
in water never keep still. They wander about without a plan, and grains of stone dust do the
same, so it is not life that moves them.

In 1905 **Albert Einstein** explained it: the molecules of the water hit the grain from all
sides, and never evenly. The large disk here is such a grain. Each small piece hardly moves
it, but the hits do not cancel out, and their sum changes all the time.

### How far does it get?

Not as far as you may think. It turns so often that it needs four times as long to get twice
as far: the distance grows as the **square root** of the time. From that and from what he
measured through a microscope, **Jean Perrin** could count how many molecules there are in a
drop of water, and it was the end of the doubts that there are atoms.

### How fast is it?

In a gas that has settled, a heavy piece has the same energy on average as a light one. The
large disk here has 64 times the mass of a small one, so it is about 8 times slower.

**Try it:** make the disk smaller, and its trail becomes longer and more jagged.
`,p=`## Honeycomb

Bees build with hexagons, and there is a good reason. Of all ways to divide the plane into
cells of equal area, the hexagons need the least wall. People believed it for two thousand
years, but **Thomas Hales** proved it only in 1999.

Is a wall of hexagons harder to break? We tried it, with 30 pieces of the same size and shots
at nearly the middle. The white disk came 160 cm far through squares, but only 120 cm through
hexagons. Through disks it came no farther than 86 cm.

A part of that is weight. The size is measured from the middle to a corner, so a hexagon has
a third more area than a square of the same size, and a disk has 60% more. Heavier walls
stop the disk sooner.

**Try it:** take the same wall with other pieces under *Shape*.
`,v=`## Ice crystal

Only one wedge of this picture is real. Its two straight sides are mirrors, and all the rest
is what you would see in them: the wedge and its image, turned around the middle again and
again.

The mirrors do more than show. A disk that comes to one meets its own image there, which
comes from the other side just as fast. When two equal disks hit head-on, each goes back as
if there had been a wall between them. So **bouncing off a mirror and hitting one's own
image are the same thing**, and the whole round picture is what would really happen if all
of these disks were there, at the start placed and sent exactly as the images show.

### Why not reckon all of them?

One could, and for some seconds it would look the same. But a computer rounds each number a
little, and the disks here are as sensitive to that as the balls in the stadium: after a few
seconds the first differences would be seen, and the crystal would fall apart. In the
wedge nothing can fall apart, since there is only one of each.

The kaleidoscope was made in 1816 by **David Brewster** with two mirrors in a tube, and an
angle between them that goes evenly into a full turn, as here.

**Try it:** change *Folds*, and make the pieces larger until the wedge is crowded.
`,k=`## Rays of light

These balls pass through each other, so each one only meets the mirrors and the round wall.

Look at a place where a line meets a mirror. The ball turns back there, but its image takes
over on the other side, and if you follow the line you see no corner: it goes **straight
on**. The two only swap places. So each ball and its images together draw straight lines
across the whole circle that turn only at the round wall. These are the ways of a ball on a
round table, drawn many times over, turned and reflected. (The balls have a size, so there
is a narrow gap at each mirror.)

That is why there is a round hole in the middle, with a bright edge. As on the round table,
every line keeps the same distance from the middle. Each ball makes a ring of its own, and
where many lines run along the edge of a hole it is brightest.

Unfolding a way at a mirror, so that it goes straight, is a favorite trick of
mathematicians. It turns a question about many bounces into one about a single straight
line.

**Try it:** set *When they meet* to *Bounce*. The rings are gone after the first hits, since
each hit gives a ball another distance from the middle.
`,_=`## Making room

The gun shoots in all directions, and three rings of stars are in the way. A bullet that hits a
star pushes it outward and flies on in another direction.

After one push a star slides a little, and the floor stops it. But the next bullet is on its
way. The stream as a whole acts like a pressure from the middle. The air in a balloon does the
same: its pressure is nothing but a great many small hits.

**Try it:** give the gun a simple angle such as 90°. All its force goes into four spokes then,
and the stars between them are left alone.
`,T=`## Red and blue

Nobody tells the pieces to mix. Each one only goes straight on until it hits something. And
yet after a while blue and red are all over the room, and they never part again.

It is a matter of counting. For each piece there are two sides on which it can be. With 100
pieces that makes $2^{100}$ ways to be spread over the two sides, a number with 31 digits.
In only one of them is all the blue on the left and all the red on the right. In nearly all
of the others there is a bit of everything everywhere. So the pieces need no reason to mix:
there are simply far more ways to be mixed.

**Ludwig Boltzmann** explained in the 1870s that this is why heat spreads and why time seems
to have a direction. The number of ways, or rather its logarithm, is the **entropy**.

### Backward

Each single hit could as well happen the other way around. If you turned the speed of every
piece exactly around, they would part again and end up as they began. But it would have to
be exact: one piece that is off by a little, and after a few hits all of them go wrong.

**Try it:** make the pieces larger, so that they push through a crowd. Mixing takes much
longer then.
`,I=`## Mushroom

Order and chaos on one table, and a sharp border between them.

The cap is half of a circle. A ball in it that bounces off the flat underside does the same
as in a full circle, only folded over, so it keeps its distance from the middle of the cap,
as in *The circle*. If that distance is larger than half the width of the stem, the ball
never finds the opening. It stays in the cap forever, in perfect order.

A ball that comes nearer to the middle finds the stem at some time. It goes down, bounces
about and comes back at another angle, and nothing is left of its order. It will be in all
the places that the balls of the first kind leave free.

**Leonid Bunimovich** thought of this table in 2001. In most systems in nature order and
chaos are mixed at all scales, like islands with smaller islands around them, down to the
smallest. The mushroom has one island and one sea, and you can write down the shore between
them.

**Try it:** pull at different angles from the same place and look for the angle at which the
fan is torn: some balls stay in the cap and the others leave.
`,$=`## Nothing is lost

One disk brings all the energy, and the hits spread it over everybody. Who gets how much in the
end? One might expect that the large pieces or the fast ones win. The answer is more
democratic: every **way to move** gets the same share.

A piece can move to the side, move up and down, and spin. That makes three ways each for the
bars, the square and the triangles. The disk has only two: without friction nothing can ever
make a disk spin. Together that is $5 \\cdot 3 + 2 = 17$ ways, so each should hold
$\\frac{1}{17}$ or 5.9% of the energy, on average over a long time.

We let the app play this scene for 50 minutes and took the average. The spin of each piece had
between 5.6% and 6.1%, and the disk had 12.0% in its two ways.

This is the **law of equal shares** of Maxwell and Boltzmann. It says how much heat a gas can
store. Air needs more heat to warm up than a gas of single atoms, because its molecules are
pairs of atoms, and those can also spin.

**Try it:** wait a while and compare. The lighter a piece, the faster it has to be for its
share. The disk and the triangles are the lightest here.
`,A=`## Off the wall

A block stands between you and the red disk, so the way leads over a wall. Here is a trick:
imagine the red disk's **mirror image** behind the wall, and shoot straight at the image.
The bounce folds the way back, and the shot arrives at the real one.

It works exactly if a disk leaves the wall at the same angle at which it came. The wall here
gives back only 90% of the speed toward it, so the disk leaves a little flatter and arrives
too far along the wall. Aim a little short of the image to make up for it.

With two walls you mirror twice: first in the last wall, then that image in the first one.
The guide line does it for you and shows the first two bounces.

**Try it:** set *Wall bounce* to 1 and *Friction at hits* to 0 on the *Physics* card. Then
the image is exact.
`,x=`## The post

On an empty rectangle a ball keeps its two speeds, along the table and across it: a bounce
only turns one of them around. It never goes in more than four directions, and balls that
start side by side stay side by side.

One round post ends that. Two balls that hit it close to each other leave in clearly
different directions, since a round wall that bulges toward the ball works like a curved
mirror that makes things look smaller: it always spreads and never bundles. The next hit
spreads them again.

**Yakov Sinai** studied this table in 1970. He wanted to know why a gas forgets how it
began. Two balls that hit each other are like one point that bounces off a round post, and
more balls are like a point in a space with more dimensions. The post is the simplest case.
He proved that almost every way goes everywhere, and the table has his name: a **Sinai
billiard**.

**Try it:** set *Post* to *None* and watch the order that is left. Then add a post of one
centimeter, the smallest there is. It takes longer until the first ball finds it, but one is
enough.
`,S=`## Round ends

Shoot along the straight wall, and the round end takes the disk all the way around and sends it
back on the other side. The wall pushes it toward the center of the half circle all the time,
and that push only turns the speed. It does not take any.

What does take some is the friction that goes with the push. In a tight bend the wall has to
push harder, but over a shorter way, and the two cancel exactly. With the friction $\\mu$ and
the turn $\\theta$, the speed goes down by the factor

$$e^{-\\mu\\,\\theta}$$

no matter how wide the bend is. Here $\\mu$ is 0.05 and the turn is $\\pi$. So the wall takes 15%
of the speed. The board takes a little more.

**Leonhard Euler** found this rule for a rope around a post. It is the reason why a sailor can
hold a large ship with one hand: after a few turns of the rope around the post, hardly anything
of the pull is left.

**Try it:** put the white disk down close to the lower wall and shoot straight along it. It
comes back along the upper one.
`,q=`## Six-pocket pool

Fifteen balls in a triangle, a white one, and six pockets. The table is nine feet long, as
in a tournament, and a pocket takes a ball when the ball's center comes over it.

### The right angle

Two balls have the same mass, and that makes their hits simple. If the white ball is not hit
in the middle and nothing is lost, the two leave the hit **at a right angle** to each other.
Real balls lose a little, and so do these: they give back 95% of the speed with which they
met, so the angle is a bit under 90°.

You can use it. The ball that is hit goes along the line through the two centers at the
moment of the hit. The white one goes off at a right angle to that line, so you know both
ways before you shoot. In a straight shot there is no angle: the white ball stops almost
dead and the other one takes all of its speed.

### At the cushion

A ball leaves a cushion a little flatter than it came, because the cushion gives back only a
part of the speed toward it, 75% here, and most of the speed along it stays. Set *Wall
bounce* to 1 and *Friction at hits* to 0 on the *Physics* card, and the angles are the same,
as in a mirror.

**Try it:** take the shot back and make it again, slightly to one side. The guide line shows
where both balls go.
`,W=`## Spiral arms

At 72°, a fifth of a full turn, every fifth bullet goes the same way: five straight spokes. One
degree more, and every fifth bullet goes 5° beyond the one before it. So a spoke bends, and the
five of them are the arms of a pinwheel.

No bullet flies along an arm. Each one goes straight outward, and only the line through the
bullets is bent. The water of a turning lawn sprinkler does the same, and so do the arms that a
turning lighthouse would draw in the fog if light were slow.

**Try it:** *Trails* in the card *Look* show the straight ways of the bullets. Then turn the gun
the other way, to 71°, and the arms bend to the other side.
`,B=`## Stadium

Take a circle, cut it in two halves and put a straight piece between them. The circle keeps
perfect order. The stadium has none.

For its first bounces the fan stays together. A round end even bundles it, as a hollow
mirror does with light. But past the bundle the balls spread again, and because the table is
longer than a circle they spread for longer than they were bundled. Each round end leaves
them a little farther apart than before, and small distances that are multiplied again and
again soon are as large as the table.

In the 1970s **Leonid Bunimovich** proved that this is enough for chaos, however short the
straight part is. Almost every ball comes near every point of the table in every direction,
and spends as much time in one place as in any other of the same size.

### Chaos is not chance

Nothing is random here. The same shot gives the same picture each time: press *Start again*
and see. But to say where a ball is after twenty bounces you would have to know its first
direction to many more digits than you can ever measure. That is what mathematicians call
**chaos**.

**Try it:** make the spread as small as it goes. The balls take a few bounces more to part,
and then it all looks the same. Compare the circle, where they never do.
`,H=`## Dance of the stars

A disk without friction can never be made to spin, because each hit pushes it toward its
middle. A star can. A tip that is hit gets a push that goes past the middle, and the star
turns.

In this way the energy of flying becomes energy of spinning, and back again. With many
pieces the two find a balance after some time. A piece in the plane can move in three ways,
to the side, up and down, and around, and **each of the three gets the same share on
average**. That holds for stars, bars and triangles alike, however heavy or long they are.

A mirror turns a spin around: the image of a star that spins to the left spins to the right.
So all of the stars together never have a spin, for each has a partner that spins against
it.

**Try it:** choose *Bar* on the *Shape* card. A long bar is quickly made to spin, and it
sweeps the others away.
`,F=`## A field of stars

A disk can only be pushed away from where it was hit. A star has points that stick out, and a
push at a point has a long arm. So the stars spin. After a hard shot here a star has turned by
more than 100 degrees on average. Put disks of the same size in their place, and they turn by
less than 40.

Only a shot exactly along the middle row spins none of them, since each push then goes through
the middle of the next star. Half a degree beside it is enough.

Two stars can also hook into each other. Each of the notches between the points is a small
trap, and a point that is caught there drags the whole star along. Pieces that bulge out
everywhere cannot do that. Mathematicians call those *convex*.

A star is hard for the computer too. To find out whether two convex pieces touch, it is enough
to look for one line between them. For two stars there may be no such line although they are
apart. So the app cuts each star into convex parts and looks at those.

**Try it:** slow the time down and follow one star through the whole shot.
`,O=`## Sunflower

A gun in the middle turns by the same angle after each shot, and nothing else happens. The
angle alone makes the picture.

Try simple fractions of a full turn first. At 90° every fourth bullet goes the same way, and
there are four **spokes**. At 120° there are three, at 144° five. Between the spokes the room
stays empty.

### The angle that never comes back

To fill the room evenly you need an angle that is not close to any simple fraction of a turn, or
spokes and arms will show. The best one of all is the **golden angle**,

$$360^\\circ \\cdot \\left(1 - \\frac{\\sqrt{5} - 1}{2}\\right) \\approx 137.5^\\circ,$$

which divides the full turn in the golden ratio. Of all numbers the golden ratio is the hardest
to come close to by simple fractions.

Sunflowers do this. Each new seed grows near the middle, turned by about 137.5° from the last
one, and pushes the older ones outward. So every seed gets as much room as the others. Count the
spirals that you see, to the left and to the right. In most sunflowers they are two neighbors in
the row 1, 1, 2, 3, 5, 8, 13, 21, 34, …, in which each number is the sum of the two before it:
the **Fibonacci numbers**.

**Try it:** set *Turn* to 137° and then to 138°. Half a degree is enough to see arms.
`,E=`## Ring of triangles

Two triangles nearly always hit in the same way: a corner of one against a side of the
other. That two corners hit exactly, or that two sides meet flat, happens almost never.

The push goes at a right angle to the side that is hit. If that line goes past the middle of
a triangle, it also starts to spin or spins faster or slower. What stays the same in every
hit is the sum of the momentum, the sum of the energy, and the sum of the spin about any
point. Those three rules and the direction of the push say all about what happens next.

**Try it:** slow down the time until you see the corners arrive, and look for a triangle
that stops spinning at a hit.
`,P=`## Two in, two out

As many disks leave the row as have hit it, and just as fast. Two equal disks swap their speeds
in a straight hit, so each speed that comes in is handed from disk to disk until it goes out at
the other end. Two disks bring two speeds, one right after the other.

What if more disks come than there are in the row? The rule still holds. With five strikers and
a row of three, five disks go on: the whole row, and the last two strikers behind it.

**Try it:** set *Strikers* to 5 and *Disks* to 3. Then lower the *Bounce* on the *Physics* card,
and the swap is no longer clean: every disk keeps a part of the speed.
`,z=`## The wall

Every second column is moved up by half a block, as in a wall of bricks. So no block has only
one neighbor behind it: whoever is hit pushes two others, those push three, and the hit fans
out. That is why bricklayers do it too. A load on one brick is soon carried by many.

The white disk is made of something heavier than wood. With *Its weight* at 4× it goes right
through. At 1× it is about as heavy as one of the blocks. Then it only bounces off, and a third
of the blocks hardly move.

**Try it:** move *Gaps* up. The first block then has room to pick up speed, and the hit goes
through the wall in a visible wave.
`,M=`## The whip

When a disk hits a lighter one straight on, the lighter one leaves faster than the first one
came. A ball that hits another with mass $m$ times its own gives it

$$\\frac{2}{1 + m}$$

of its speed, if nothing is lost. Here each disk is 82% as wide as the one before it and so has
two thirds of its mass. That makes the hit 1.2 times as fast at each step. It does not sound
like much, but there are eleven steps, and the last disk flies off **seven times** as fast as
the striker came.

The last disk has only an 80th part of the mass of the striker. Still it carries two thirds of
all the energy. If the striker had hit it directly, it would have got a twentieth of that
energy. Many small steps hand energy on far better than one large one.

A whip works in a similar way. The motion runs along it into thinner and lighter parts, until
its end is faster than sound. The crack is that end breaking through the speed of sound.

**Try it:** set *Next size* above 100%, and the row becomes a brake.
`;export{c as A,d as B,l as C,r as D,i as E,h as F,o as G,s as H,n as I,a as J,t as K,e as L,M as _,z as a,P as b,E as c,O as d,F as e,H as f,B as g,W as h,q as i,S as j,x as k,A as l,$ as m,I as n,T as o,_ as p,k as q,v as r,p as s,y as t,b as u,g as v,w,u as x,f as y,m as z};
