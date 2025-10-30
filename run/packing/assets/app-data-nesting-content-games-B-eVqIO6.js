const e=`**Cut a Shape** asks you to build up a shape with parts cut from a figure, which may be the same
one or another, along straight lines or round ones.

## Where it comes from

Two polygons with the same area can always be cut into pieces that make each other. This is
the Wallace-Bolyai-Gerwien theorem. It does not say how few pieces are needed, and finding
short cuts is the puzzle.

The theorem of Pythagoras has many cut proofs. Henry Perigal's cut fills the large square
with the small square and four quarters. Zhao Shuang drew a diagram of this kind in the 3rd
century, in his commentary on the Zhoubi Suanjing, and Liu Hui gave another proof of the
theorem in 263. Henry Ernest Dudeney's Haberdasher's Puzzle makes an equilateral triangle and
a square from the same four pieces.

## How to play

Six of the twelve half shields have to be turned over. In the square of side 7, the six
triangles can be turned over too. The round levels have edges made of arcs, so their pieces
meet along curves. The five propellers of the pentagon level are all alike.

## The math

The golden triangle has base angles of 72 degrees and an apex of 36 degrees. Each leg is
$\\varphi = (1+\\sqrt{5})/2$ times the base. Cutting off a golden gnomon leaves a smaller
golden triangle, with sides $1/\\varphi$ of the first. The pentagram cuts a regular pentagon
into five golden triangles, five gnomons and a smaller pentagon. That pentagon has sides
$1/\\varphi^2$ of the big one's, so it has $1/\\varphi^4$ of its area.

The square of side $3 + 4 = 7$ holds four right triangles with legs 3 and 4. The tilted
square left in its middle has area $25 = 3^2 + 4^2$. In Dudeney's puzzle the equilateral
triangle and the square have the same area, so the same four pieces can make both.

A pentagon can be cut into five copies of one curved propeller, each turned 72 degrees from
the last, so each piece is a fifth of its area.
`,n=`**Circles in Polygons** asks you to fit equal circles into a regular polygon, one whose sides
and corners are all alike. Its ten levels have a pentagon (3 levels), a hexagon (3), a heptagon
(2) and an octagon (2), with five to eight sides. Each is the smallest known for its count.

## Where it comes from

George Sicherman found the packings in a pentagon in 2012, and David W. Cantrell those of 9 and
15 circles in a hexagon, in 2002 and 2006. Eckard Specht, who runs the web site Packomania,
found those in a heptagon and that of 11 in an octagon in 2020, and Paolo Amore that of 6 in an
octagon in the same year.

Only seven in a hexagon is proved to be the best. That follows from work of Helmut Groemer in
1960 and Norman Oler in 1961.

In all the levels but seven in a hexagon, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A circle looks the same however it is turned, so only its place matters. Seven in a hexagon is
the easy one, with six circles around the one in the middle. The other packings are not so even,
although their rooms are: the best one often leans to one side, or leaves a circle loose.

## The math

The hexagon suits circles best, because the densest pattern in the plane puts six circles around
each one. Seven circles of radius $r$ fit in a hexagon of side
$\\left(2 + \\frac{2}{\\sqrt{3}}\\right) r \\approx 3.155\\,r$, and 19 in one of side
$\\left(4 + \\frac{2}{\\sqrt{3}}\\right) r$.

Take one of the seven away, and the hexagon still cannot be any smaller. In a pentagon, a
heptagon or an octagon no pattern fits so evenly.

## References

- Helmut Groemer, [Über die Einlagerung von Kreisen in einen konvexen
  Bereich](https://doi.org/10.1007/BF01159721), *Mathematische Zeitschrift* 73 (1960), 285–294.
- Norman Oler, [A Finite Packing Problem](https://doi.org/10.4153/CMB-1961-018-7), *Canadian
  Mathematical Bulletin* 4 (1961), 153–155.
- Erich Friedman, *Erich's Packing Center*: [Circles in
  Pentagons](https://erich-friedman.github.io/packing/cirinpen/) and [Circles in
  Hexagons](https://erich-friedman.github.io/packing/cirinhex/).
- Eckard Specht, *Packomania*: [pentagon](https://www.packomania.com/cpt/cpt.html),
  [hexagon](https://www.packomania.com/chx/chx.html),
  [heptagon](https://www.packomania.com/chp/chp.html) and
  [octagon](https://www.packomania.com/coc/coc.html).
- Packing Arena, its records of [circles in a
  pentagon](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinpen),
  [a
  hexagon](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinhex),
  [a
  heptagon](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinhep)
  and [an
  octagon](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinoct).
`,a=`**Circles in Other Shapes** asks you to fit equal circles into a half circle (3 levels), a
quarter circle (3), a right triangle with two equal sides (2), a box twice as long as it is wide
(2) and an L of three squares (2). Each is the smallest known for its count.

## Where it comes from

David A. Paterson found the packings in a half circle in 2009, and two of those in a quarter
circle in 2010. David W. Cantrell found the third one there, both of those in the L, and the one
of 11 circles in a right triangle, between 2005 and 2010. The two in a box are Eckard Specht's,
from 2010.

For seven circles in a right triangle there is a proof: Yinfeng Xu showed in 1996 that no
smaller one will do. The others may still be beaten.

In all twelve levels, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A circle looks the same however it is turned, so only its place matters. The sharp corners are
the hard part. No circle reaches far into them, so it is worth asking first how many circles go
near each corner. In several levels a circle is left loose.

## The math

A circle of radius $r$ in a corner of angle $\\theta$ has its center at a distance
$\\frac{r}{\\sin(\\theta/2)}$ from the corner. In a square corner that is about $1.41\\,r$. In the
sharp corners of the right triangle, of 45 degrees, it is about $2.61\\,r$, so more of the corner
is wasted.

Some of the sizes are neat numbers. The half circle for eight circles has a radius of
$\\left(1+\\sqrt{2}+\\sqrt{6}\\right) r \\approx 4.864\\,r$.

## References

- Yinfeng Xu, [On the Minimum Distance Determined by n (≤ 7) Points in an Isosceles Right
  Triangle](https://doi.org/10.1007/BF02007736), *Acta Mathematicae Applicatae Sinica* 12
  (1996), 169–175.
- Erich Friedman, *Erich's Packing Center*: [Circles in Isosceles Right
  Triangles](https://erich-friedman.github.io/packing/cirintan/) and [Circles in
  L's](https://erich-friedman.github.io/packing/cirinl/).
- Eckard Specht, *Packomania*: [half circle](https://www.packomania.com/csc/csc.html), [quarter
  circle](https://www.packomania.com/ccq/ccq.html), [right
  triangle](https://www.packomania.com/crt/crt.html) and
  [box](https://www.packomania.com/crc_500/crc.html).
- Packing Arena, its records of [circles in a half
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinsemcir),
  [a quarter
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinquacir),
  [a right
  triangle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirintan),
  [a box](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirindom)
  and [an
  L](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinl).
`,t=`**Circles in a Square** asks you to fit equal circles into the smallest square that holds them.
Its ten levels have 7 to 22 circles.

## Where it comes from

All ten packings are proved to be the best possible. J. Schaer proved the one for 7 circles in
1964, and with A. Meir the one for 8, in a paper of 1965. G. Wengerodt proved the one for 14 in
1987. C. de Groot, R. Peikert and D. Würtz proved the one for 10 in 1990 with the help of a
computer, and Peikert and others those for 11, 13, 15, 17 and 19 in 1991. K. J. Nurmela and P.
R. J. Östergård proved the one for 22 in 1999.

The places of the pieces for 7, 10 and 13 circles are from Packomania, a web site of circle
packings by Eckard Specht. For the others, the places of the pieces are from the data of
[Packing Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A circle looks the same however it is turned, so only its place matters. Some of these packings
are nearly rows, with one or two circles pushed out of line. Others follow no pattern at all,
and in some a circle is left loose.

## The math

Four circles fit in a square as two rows of two, and nine as three rows of three. In a grid of
$k$ by $k$, circles of radius $r$ need a square of side $2kr$. The grid is the best for 4, 9,
16, 25 and 36 circles. For 49 it is not: in 1996 Ronald L. Graham and Boris D. Lubachevsky found
a packing in a square of side about $13.948\\,r$, a little under $14\\,r$.

The reason is that a grid wastes space. It covers only $\\frac{\\pi}{4} \\approx 0.785$ of the
square, and the hexagonal pattern, in which each circle touches six others, covers about 0.907
of the plane. The more circles there are, the more that difference counts.

## References

- R. L. Graham and B. D. Lubachevsky, [Repeated Patterns of Dense Packings of Equal Disks in a
  Square](https://doi.org/10.37236/1240), *Electronic Journal of Combinatorics* 3 (1996).
- C. de Groot, R. Peikert and D. Würtz, "The Optimal Packing of Ten Equal Circles in a Square",
  IPS Research Report 90-12, ETH Zurich (1990).
- K. J. Nurmela and P. R. J. Östergård, [More Optimal Packings of Equal Circles in a
  Square](https://doi.org/10.1007/PL00009472), *Discrete & Computational Geometry* 22 (1999),
  439–457.
- R. Peikert, D. Würtz, M. Monagan and C. de Groot, [Packing Circles in a Square: A Review and
  New Results](https://doi.org/10.1007/BFb0113271), in *System Modelling and Optimization*, a
  conference of 1991, Springer (1992), 45–54.
- J. Schaer, [The Densest Packing of 9 Circles in a
  Square](https://doi.org/10.4153/CMB-1965-018-9), *Canadian Mathematical Bulletin* 8 (1965),
  273–277: its table has the best packings of two to nine.
- J. Schaer and A. Meir, [On a Geometric Extremum
  Problem](https://doi.org/10.4153/CMB-1965-004-x), *Canadian Mathematical Bulletin* 8 (1965),
  21–27.
- G. Wengerodt, [Die dichteste Packung von 14 Kreisen in einem
  Quadrat](https://eudml.org/doc/138375), *Beiträge zur Algebra und Geometrie* 25 (1987), 25–46.
- Eckard Specht, *Packomania*: [Circles in a square](https://www.packomania.com/csq/csq.html).
- Packing Arena, its records of [circles in a
  square](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirinsqu).
`,s=`**Circles in a Triangle** asks you to fit equal circles into the smallest triangle known to hold
them. The triangle has three equal sides, and the eight levels have 3 to 18 circles.

## Where it comes from

With 3, 6 or 10 circles the best packing is a neat stack, like the balls at the start of a game
of pool. That no smaller triangle will do follows from work of Helmut Groemer in 1960 and Norman
Oler in 1961. Hans Melissen proved the best packings for 7, 8 and 11 circles in 1993, and he
found those for 16 and 18 with P. C. Schuur in 1995.

Iota's team obtained the solution for 7 circles with a computer search, while developing this
game. For 8 circles and for 11 or more, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A circle looks the same however it is turned, so only its place matters. The stack is the best
for 3, 6 and 10. One circle more spoils it: the packings for 7, 11 and 16 are not a stack with
something added, and some have a loose circle.

## The math

A stack with $k$ circles on each side has $\\frac{k(k+1)}{2}$ circles: 1, 3, 6, 10, 15 and so on.
If the circles have radius $r$, it needs a triangle of side

$$\\left(2(k-1) + 2\\sqrt{3}\\right) r.$$

Take one circle out of a full stack. Can the triangle be smaller then? Erdős and Oler guessed in
1961 that it never can. For 2, 5, 9 and 14 circles this is proved, but nobody has a proof for
every stack.

## References

- Helmut Groemer, [Über die Einlagerung von Kreisen in einen konvexen
  Bereich](https://doi.org/10.1007/BF01159721), *Mathematische Zeitschrift* 73 (1960), 285–294.
- Hans Melissen, [Densest Packings of Congruent Circles in an Equilateral
  Triangle](https://doi.org/10.1080/00029890.1993.11990512), *American Mathematical Monthly* 100
  (1993), 916–925.
- J. B. M. Melissen and P. C. Schuur, [Packing 16, 17 or 18 Circles in an Equilateral
  Triangle](https://doi.org/10.1016/0012-365X%2895%2990139-C), *Discrete Mathematics* 145
  (1995), 333–342.
- Norman Oler, [A Finite Packing Problem](https://doi.org/10.4153/CMB-1961-018-7), *Canadian
  Mathematical Bulletin* 4 (1961), 153–155.
- Charles Payan, [Empilement de cercles égaux dans un triangle équilatéral. À propos d'une
  conjecture d'Erdős–Oler](https://doi.org/10.1016/S0012-365X%2896%2900201-4), *Discrete
  Mathematics* 165–166 (1997), 555–565.
- Erich Friedman, *Erich's Packing Center*: [Circles in
  Triangles](https://erich-friedman.github.io/packing/cirintri/).
- Packing Arena, its records of [circles in a
  triangle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirintri).
`,i=`**Circles in a Circle** asks you to fit equal circles into the smallest circle known to hold
them. Its ten levels have 10 to 22 circles.

## Where it comes from

The densest way to pack equal circles in a plane is the hexagonal pattern, in which each circle
touches six others. Axel Thue said so in 1890, and László Fejes Tóth gave the first full proof
about half a century later. Inside a round wall that pattern seldom fits, and the best packing
breaks it.

Sidney Kravitz found the packings for 12 and 15 circles in 1967, Michael Goldberg those for 14,
16 and 20 in 1971, and George E. Reis those for 17 and 22 in 1975.

Proofs came more slowly. Udo Pirl proved the packing for 10 the best in 1969, and Hans Melissen
the one for 11 in 1994. Ferenc Fodor proved those for 12, 13 and 14 between 2000 and 2003.
Proofs for 15 and 16, made with computers, were published in 2026. For 17, 20 and 22 no proof is
known.

Packomania, a web site of circle packings by Eckard Specht, lists the best known for thousands
of counts. The places of the pieces for 10, 11 and 13 circles are from there. For the others,
the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A circle looks the same however it is turned, so only its place matters. In most of these
packings a ring of circles goes around the wall, with a few in the middle. How many go in the
ring is the first thing to find out. In some levels a circle is left loose: it has room to move,
and nothing holds it.

## The math

If the circles have radius $r$, a circle of radius $R$ can hold $n$ of them only when
$R \\ge \\sqrt{n}\\, r$, since their areas must fit. Circles never cover a region fully, so every
level has gaps. Even the hexagonal pattern covers only $\\frac{\\pi}{2\\sqrt{3}} \\approx 0.907$ of
the plane.

For 16 circles the bound is 4, and the best circle has a radius about 4.615 times $r$.

## References

- L. Fejes (László Fejes Tóth), [Über einen geometrischen
  Satz](https://doi.org/10.1007/BF01181430), *Mathematische Zeitschrift* 46 (1940), 83–85.
- Ferenc Fodor, [The Densest Packing of 12 Congruent Circles in a
  Circle](https://ftp.gwdg.de/pub/misc/EMIS/journals/BAG/vol.41/no.2/9.html), *Beiträge zur
  Algebra und Geometrie* 41 (2000), 401–409.
- Ferenc Fodor, [The Densest Packing of 13 Congruent Circles in a
  Circle](https://ftp.gwdg.de/pub/misc/EMIS/journals/BAG/vol.44/no.2/10.html), *Beiträge zur
  Algebra und Geometrie* 44 (2003), 431–440.
- Ferenc Fodor, "Packing of 14 Congruent Circles in a Circle", *Studies of the University of
  Žilina, Mathematical Series* 16 (2003), 25–34.
- Michael Goldberg, [Packing of 14, 16, 17 and 20 Circles in a
  Circle](https://doi.org/10.1080/0025570X.1971.11976122), *Mathematics Magazine* 44 (1971),
  134–139.
- Sidney Kravitz, [Packing Cylinders into Cylindrical
  Containers](https://doi.org/10.1080/0025570X.1967.11975768), *Mathematics Magazine* 40 (1967),
  65–71.
- Hans Melissen, [Densest Packings of Eleven Congruent Circles in a
  Circle](https://doi.org/10.1007/BF01263647), *Geometriae Dedicata* 50 (1994), 15–25.
- Peleg Michael, [Optimal packings of 15, 16 and 18 equal circles in a
  circle](https://github.com/peleg773/circle-packing-lean) (2026).
- Udo Pirl, [Der Mindestabstand von n in der Einheitskreisscheibe gelegenen
  Punkten](https://doi.org/10.1002/mana.19690400110), *Mathematische Nachrichten* 40 (1969),
  111–124.
- George E. Reis, [Dense Packing of Equal Circles Within a
  Circle](https://doi.org/10.1080/0025570X.1975.11976434), *Mathematics Magazine* 48 (1975),
  33–37.
- ziifave, [Fifteen equal disks](https://github.com/ziifave/unequal-circle-proof) (2026).
- Eckard Specht, *Packomania*: [Circles in a circle](https://www.packomania.com/cci/cci.html).
- Packing Arena, its records of [circles in a
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/cirincir).
`,o=`**Find a Way** is a sliding puzzle in which one piece must reach its place, turning as it
goes and pushing what is in its way.

## Where it comes from

In 1966 Leo Moser asked how large a sofa can be and still get around a corner. The
question is known as the moving sofa problem. The sofa in the last level is usually
credited to John Hammersley, from 1968, and is made a little thinner. Joseph Gerver's
sofa of 1992 is larger
than Hammersley's by less than one percent. In 2024 Jineon Baek put forward a proof that
no sofa is larger than Gerver's.

## How to play

There are three levels: Through the crowd, Into the slot and The sofa. In the first two,
one piece must reach its place, and the others are in its way. A piece cannot jump over
another. It slides, and it pushes what is in its way. In Through the crowd, the red
square must reach the top through a crowd of blue squares, teal disks and yellow
triangles. In Into the slot, the long bar fits only once it is turned. In The sofa, the
one piece has to turn on the way round the hallway's corner, so a straight push will not
do.

## The math

The hallway in the sofa's level is one unit wide, and the sofa must turn a right angle
inside it. Hammersley's sofa is built from a rectangle, two quarter disks on its outer
ends, and a half disk taken out of one side. Its area is $\\pi/2 + 2/\\pi \\approx 2.2074$.
Gerver's shape has an area of about 2.2195, less than one percent more than Hammersley's.
`,r=`**Half Circle Packing** asks you to fit equal half circles into a shape that just holds them.
Its 19 levels have five shapes: a square (5 levels), a circle (5), a triangle (4), a larger half
circle (4) and a box (1).

## Where it comes from

Packings of whole circles have been studied for a long time, but these records are new. Except
for the box, every packing here was found in the last days of 2026, by Lam Yik Kit or by August
Zonkjer, each with the help of an AI. Nobody has proved any of them the best, so smaller shapes
may well be found.

Iota's team obtained the solution in the box while developing this game. In all the other
levels, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A half circle has a flat side and a round side, so its turn matters as much as its place. Two of
them, flat side to flat side, make a whole circle. That is a good start, but the packings here
have one whole circle at most, and slide the other pieces past each other.

## The math

Since two halves make a whole, a shape that holds $n$ circles also holds $2n$ half circles. The
half circles can do better. Four circles of radius 1 need a square of side 4, but eight half
circles fit in one of side about 3.825. Two circles need a half circle of radius
$1+\\sqrt{2} \\approx 2.414$, and four half circles need only $\\sqrt{5} \\approx 2.236$.

In the box of eight, each piece of radius 10 is 16 along and 12 up or down from the next. Since
$12^2 + 16^2 = 20^2$, their centers are 20 apart, which is one full diameter: the round sides
just touch.

## References

- Packing Arena, its records of [half circles in a
  square](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/semcirinsqu),
  [a
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/semcirincir),
  [a
  triangle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/semcirintri)
  and [a half
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/semcirinsemcir).
`,h=`**Odd Shapes** is a packing puzzle in which you fit stars and random outlines into
the square that holds them. Each piece has points and notches, so its neighbors must
fit into them, and each piece must be turned until they do.

## Where it comes from

In factories, cutting odd-shaped parts from sheet material with as little waste as possible is
called nesting. The pieces here are stars and random outlines, which Iota's team made with a
script while developing this game. The solutions are ours too, from a computer search. The
search minimizes the overlap between the pieces, and it shrinks the square for as long as the
pieces can still be kept apart. The squares are the smallest it found. They are not proven to be
the smallest possible.

## How to play

There are eight levels. The first three use copies of one star. Levels four to six
mix stars with odd shapes, and the last two use six different pieces. Each level has
four to eight pieces, and all of them go into the square. Pieces come from the tray
and may lie anywhere in the square. A piece turns in steps of 15 degrees and cannot
be turned over.

## The math

A piece is convex when the straight segment between any two of its points stays
inside it. A square is convex, and a star is not. Two stars fit closely when a point
of one sits in a notch of the other, and that takes the right turn. The turns come in
steps of 15 degrees, so a full turn is $360 / 15 = 24$ of them.

The pieces cover between 54 and 70 percent of their square.
`,l=`**Irregular Tilings** asks you to fill a patch with copies of one odd tile, with no gap:
Cairo's pentagon, the pinwheel, the hat or the spectre.

## Where it comes from

The Cairo pentagon takes its name from the city of Cairo, where its pattern is used for
paving. The pinwheel cuts a square into four copies of one non-convex pentagon, each turned
a quarter turn from the last.

For a long time nobody knew whether one tile could fill the plane only without a repeat. In
2023 David Smith found such a tile, the hat. With Joseph Samuel Myers, Craig Kaplan and Chaim
Goodman-Strauss, he proved that it tiles the plane only without a repeat (arXiv:2303.10798).
The spectre, the second tile of the same team, has curved sides in its original form
(arXiv:2305.17743). This game's version has straight sides, and it cannot be mirrored.

## How to play

Each level uses one kind of tile. The hat can be turned over as well as turned, since its
tilings need mirror images. The spectre cannot be turned over, since its tilings use only
turned copies. The hats fill patches of five, seven and twelve, and the spectres patches of
four, nine and twelve. The Cairo pentagons fill one patch of twelve, and the pinwheel is a
square of four.

## The math

A tiling is periodic when some shift of the plane carries it onto itself. The hat tiles the
plane only without a repeat, so no shift carries a hat tiling onto itself. The hat has 13
sides and the spectre 14. This game's spectre has straight sides, all fourteen of one length,
and its tilings use only turned copies.

The Cairo pentagon has sides 1, 1, $\\sqrt{3}-1$, 1 and 1, and angles of 120, 120, 90, 120
and 90 degrees. The pinwheel's four pieces are not convex: each has a reflex angle.
`,c=`**Move In** is a sliding puzzle in which every piece must get through a gap or around a
corner, to where it belongs.

## Where it comes from

Some levels ask how a piece gets through an opening, or round a corner, that is too narrow
for it as it lies: the bar in Through the door and the L in Around the corner. The jar's
question is a packing problem: what is the smallest round container that holds a given
number of equal circles? Seven disks of radius 1 fit in a round jar of radius 3, one in
the middle and six around it.

## How to play

There are four levels: Through the door, Around the corner, Seven in the jar and The cut
plank. In Through the door, two squares, a bar and two disks slide through a gap in a
wall, and the bar must be turned. In Around the corner, an L, a square and a disk go
around the corner to the end, and the L must be turned. In Seven in the jar, seven disks
come out of a loading area and slide through the neck of a round jar. In The cut plank,
five pieces are put back together at the end of a passage, each in its turn and the
right way up.

On the board, a piece cannot jump over another. It slides, and it pushes what is in its
way.

## The math

In the jar's level, a disk has radius 1. Seven disks fit in a circle of radius 3: one in
the middle and six around it, each touching the middle disk and its two neighbors. The
level's text says that no smaller round jar holds seven.

The plank is $9 \\times 3 = 27$ square units, cut into five slanted pieces of equal area,
$27 / 5$ each. The passage is 3 high, the same as the plank's height, so no piece has room
to spare across it.

The bar in Through the door is $56 \\times 18$, and the gap is 32 wide. The bar must turn
until its narrow side, 18, crosses the gap.
`,d=`**Penrose Tiling** asks you to fill a patch with pieces from three of Penrose's tilings, with
no gap.

## Where it comes from

Roger Penrose published his aperiodic tilings in 1974. The first tiling uses pentagons,
pentagrams, thin rhombs and boats. Its rooms are cut from a drawing on Wikimedia Commons
(public domain, by Inductiveload). The second uses kites and darts, and its rooms are built
by deflation, the subdivision rule of Rich Schwartz's "Penrose Tiling Basics" (2007), section
2. The third uses thick and thin rhombs. Its rooms are patches of de Bruijn's pentagrid
(1981), a way to build the tiling from five families of parallel lines.

## How to play

Each level uses one set. The rhomb and kite levels have two kinds of piece, and the first
tiling has four. No piece turns over here. There are nine levels: rhombs of 5, 8 and 15
tiles, the first tiling with 19, 29 and 40 pieces, and kites and darts with 19, 29 and 40
pieces.

## The math

Here $\\varphi = (1+\\sqrt{5})/2$ is the golden ratio. The thick rhomb has angles of 72 and
108 degrees, and the thin one has 36 and 144. The sides of both rhombs have one length. A
kite has sides $\\varphi$ and 1, with angles of 72, 72, 72 and 144 degrees. A dart has sides 1
and $\\varphi$, with angles of 36, 72, 36 and 216 degrees.

In a large tiling by the two rhombs, the thick ones come to about $\\varphi$ times the thin
ones. No shift of the plane carries a Penrose tiling onto itself, so the pattern never
repeats.
`,u=`**Push Around** is a sliding puzzle in which the ball cannot be taken, so another piece
must push it to its place.

## Where it comes from

Neither level has a known source outside this app.

## How to play

There are two levels: The scoop and Around the hub. In The scoop, the ball must go
through the gap in the wall to its place. The finger cannot take the ball, but it can
take the scoop, a curved piece like a ladle. Slide the scoop under the ball, carry the
ball through the gap, and bring it to its place. In Around the hub, the ball lies in the
ring between a fixed hub and the wall, and it must be pushed round the ring to the top.
The only piece the finger can take there is a curved arc. It turns about the hub and
pushes the ball ahead of it.

## The idea

A ball that the finger cannot take moves only when something pushes it. A piece cannot
jump over the ball either: it slides, and it pushes what is in its way. A fixed wall
never moves, so a piece pushed against it stops there. The pusher sets the ball's path.
Because the arc turns about the hub, the ball travels round a circle with the hub at its
center.
`,m=`**Rectangles** asks you to fill a box with rectangles, so that no gap is left and
nothing overlaps. Every piece is used, and the 14 levels have from 5 to 19 pieces.

## Where it comes from

A computer program built 13 of the levels from their fills, so every box can be filled.

The last level, Ten squares, is of an older kind: a rectangle made of squares that are all
different. Its box is 105 by 104. Zbigniew Moroń published the first two of the kind in 1925:
one of nine squares, 33 by 32, and one of ten, 65 by 47.

## How to play

A piece may turn a quarter turn to fit. Turned that way, its width and height swap. No two
pieces may overlap, and none may stick out past the edge of the box. Every piece goes in:
the solution uses them all.

## The math

A tiling covers a region with no gap and no overlap. The first check is area. The
pieces' areas must add up to the box's area exactly, or a gap or an overlap is left. The
levels are built so that they do.

A second rule shapes every box. No horizontal or vertical line runs across the box
without cutting a piece. Such a line would split the box into two smaller boxes, and the
puzzle would become two easier ones.

Each level that the program built has a set number of pieces, from a series of 5 to 19. Among
the fills that a randomized search found with that number, the level takes the one with the
fewest stacked pairs, two pieces touching along a whole common side. No fill is proved best, and
other fills may exist.
`,g=`**Smaller Copies** asks you to fill a triangle or a square with smaller copies of itself,
with no gap.

## Where it comes from

Join the midpoints of the sides of any triangle. It splits into four triangles with sides
half as long, and the middle one is turned upside down. The Sierpinski triangle, a famous
fractal, starts with the same cut. It drops the middle piece and repeats the cut in each
corner.

One of the squares is a puzzle by Henry Ernest Dudeney, Mrs. Perkins's quilt: take a quilt of 13
by 13 patches apart into as few smaller squares as you can. A square can even be made of squares
that are all different. The first one published, by Roland Sprague in 1939, has 55 of them. A.
J. W. Duijvestijn found one of 21 with a computer in 1978, and no such square has fewer.

## How to play

The big triangle is the room, and its pieces are smaller copies of it, some turned upside
down. Each level gives the sizes of its pieces, and their areas add up to the big triangle's.
The five big triangles have sides of 4, 7, 8, 10 and 23 units, and they take 7, 9, 13, 11 and
14 pieces. The one with side 8 comes back later in 40 pieces. The quilt has a side of 13 units
and takes 11 squares. The other square has a side of 64 and takes 18.

## The math

Count in unit triangles, the smallest triangles that tile the big one. An equilateral
triangle with side $n$ holds $n^2$ of them, and a copy with side $s$ covers $s^2$. So the
triangle with side 10 holds $100$ unit triangles. Three copies, with sides 4, 3 and 2, cover
$16 + 9 + 4 = 29$ of them, and the other eight pieces must cover the remaining $71$.

Halving keeps the shape. Each small triangle has sides half as long as the big one's, so its
area is a quarter of it.

Squares count the same way. The quilt holds $13^2 = 169$ patches, and its three largest pieces,
with sides 7, 6 and 6, cover $49 + 36 + 36 = 121$ of them.
`,f=`**Squares in a Circle** asks you to fit equal squares into the smallest circle known to hold
them. Its nine levels have 3 to 29 squares.

## Where it comes from

Erich Friedman collects these packings on his web site, the Packing Center. David W. Cantrell
found those for 8 and for 15 squares in 2002.

Many of the best are new. In 2026 Milan Kovacic found smaller circles for 17, 19 and 29 squares,
and Haowei Lin found one for 22. The packing for 11 is Kovacic's too.

For three counts nobody can do better. Tiago Montanher and four others proved in 2018 that the
circle for three squares is the smallest possible. In 2026 The-Anh Vu-Le proved it for every
count up to eight, with proofs that a computer checked.

Iota's team obtained the solutions for three and for six squares with a computer search, while
developing this game. For the others, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

The squares turn to any angle. A circle has no straight wall to line them up with, so in most
levels whole groups of squares lean, each group its own way. The larger counts were chosen for
that. In the best packings known of seven, nine or twelve squares, for example, all the squares
line up, so those counts are left out.

## The math

A square can touch the circle only with its corners, so there are always gaps along the wall. A
circle of radius $R$ has area $\\pi R^2$, so $n$ squares of side 1 need $R \\ge \\sqrt{n/\\pi}$. For
three squares that bound is about 0.977, but the smallest circle has radius
$\\frac{5\\sqrt{17}}{16} \\approx 1.288$. Two of the squares stand side by side, and the third sits
over the middle of them.

## References

- Erich Friedman, *Erich's Packing Center*: [Squares in
  Circles](https://erich-friedman.github.io/packing/squincir/).
- Tiago Montanher, Arnold Neumaier, Mihály Csaba Markót, Ferenc Domes and Hermann Schichl,
  [Rigorous Packing of Unit Squares into a Circle](https://doi.org/10.1007/s10898-018-0711-5),
  *Journal of Global Optimization* 73 (2019), 547–565; online in 2018.
- The-Anh Vu-Le, [Squares in Circles, in Lean
  4](https://github.com/vltanh/lean4-squares-in-circles) (2026).
- Packing Arena, its records of [squares in a
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/squincir).
`,p=`**Squares in a Triangle** asks you to fit equal squares into the smallest triangle known to hold
them. The triangle has three equal sides, and the eight levels have 3 to 26 squares.

## Where it comes from

Erich Friedman collects these packings on his web site, the Packing Center, and found those for
10 and for 15 squares himself in 1997. David W. Cantrell found those for 8 and for 17 in 2002.
Two are new: in 2026 Haowei Lin found a smaller triangle for 20 squares, and Joshua Wolk for 26.

Also in 2026, Hiroaki Hosono proved that the triangles for three and for six squares are the
smallest possible. The other six are the smallest known.

Iota's team obtained the solutions for three and for six squares with a computer search, while
developing this game. For the others, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

A square can lie flat along any of the three sides. With 10 and with 15 squares there are three
groups, one along each side. In other levels some squares line up with no side at all.

## The math

The plain way is to stack rows on one side. If the squares have side 1, a row of $k$ squares
that is the $j$-th from the bottom needs a triangle of side at least

$$k + \\frac{2j}{\\sqrt{3}}.$$

A row of two with one square on top therefore needs $1 + \\frac{4}{\\sqrt{3}} \\approx 3.309$.
Three squares fit in a smaller triangle, of side $\\frac{3}{2} + \\sqrt{3} \\approx 3.232$, when
each lies along a side of its own. It is the same at every count in this game: plain rows would
need a larger triangle than the one you are given.

## References

- Erich Friedman, *Erich's Packing Center*: [Squares in
  Triangles](https://erich-friedman.github.io/packing/squintri/).
- Hiroaki Hosono, [Unit squares in an equilateral
  triangle](https://github.com/wand125/square-packing/tree/main/problems/triangle) (2026).
- Packing Arena, its records of [squares in a
  triangle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/squintri).
`,w=`**Squares in a Square** asks you to fit equal squares into the smallest square known to hold
them. Its nine levels have 5 to 29 squares.

## Where it comes from

Frits Göbel found packings for five squares, for ten and for 27 in 1979. His packing for 28
stood as the smallest known for 46 years. Also in 1979, Walter Trump improved Göbel's packing
for 11, and Robert Wainwright refined a packing for 19 that Cottingham had found. Pertti
Hämäläinen improved Göbel's for 18 in 1980. In 1998 John Bidwell found one for 17 while still
a student. Walter Stromquist proved in 2003 that the smallest square holding ten
has side $3 + 1/\\sqrt{2}$. Gensane and Ryckelynck gave a packing for 29 in 2004, the best
known until 2025, when Thomas Schadt found a better one with a computer program. In the same
year David Ellsworth found a smaller packing for 28, also with a computer.

Erich Friedman's survey, *Packing unit squares in squares* (2009), collects these records. For a
long time only the packings for five and for ten were proved to be the smallest possible, five
by Göbel himself.

In 2026 the proofs came one after another, made and checked with computers. Manasseh Ahmed
proved the packing for 11, Marc Leonard Overbeck and others the one for 17, Mira Cult the one
for 18, Oscar Fitzharding the one for 19, and wlo2, who goes by that name, the one for 27.
FFMeat published a proof for 28 in December. The Squares Project, a web site, gathers and checks
these proofs. The packing for 29 is the smallest known.

In the levels of ten squares and more, the places of the squares are from the drawings on David
Ellsworth's page of records.

## How to play

The squares turn to any angle, and some of the best packings lean them at odd angles.
Fit every square inside the container, with no two overlapping. Gaps are allowed, so the
squares need not fill the container.

## The math

A square of side $s$ has area $s^2$, so $n$ unit squares need $s \\ge \\sqrt{n}$. That
bound is only a floor. Lined up with the sides, $n$ squares need the next whole side up,
$\\lceil \\sqrt{n} \\rceil$. The best known sides for the nine levels are all
smaller than that, so some squares must tilt.

For $n = k^2$ squares the grid is the obvious packing, with side $k$. None of the nine
counts here is a square number, so none of them fits a plain grid exactly.

## References

- David Ellsworth, [Squares in
  Squares](https://kingbird.myphotos.cc/packing/squares_in_squares.html): the records up to now,
  with who found each and when.
- Erich Friedman, [Packing Unit Squares in Squares: A Survey and New
  Results](https://www.combinatorics.org/ojs/index.php/eljc/article/view/DS7), *Electronic
  Journal of Combinatorics*, Dynamic Survey DS7 (2009).
- Thierry Gensane and Philippe Ryckelynck, [Improved Dense Packings of Congruent Squares in a
  Square](https://doi.org/10.1007/s00454-004-1129-z), *Discrete & Computational Geometry* 34
  (2005), 97–109; online in 2004.
- Frits Göbel, "Geometrical Packing and Covering Problems", in A. Schrijver (ed.), *Packing and
  Covering in Combinatorics*, Mathematical Centre Tracts 106 (1979), 179–199.
- The Squares Project, its pages for [11](https://squaremath.org/cases/11.html),
  [17](https://squaremath.org/cases/17.html), [18](https://squaremath.org/cases/18.html),
  [19](https://squaremath.org/cases/19.html), [27](https://squaremath.org/cases/27.html) and
  [28](https://squaremath.org/cases/28.html) squares, with the proofs of 2026.
- Walter Stromquist, [Packing 10 or 11 Unit Squares in a Square](https://doi.org/10.37236/1701),
  *Electronic Journal of Combinatorics* 10 (2003).
`,b=`**Stomachion Figures** is a set of picture outlines: fill each one with all fourteen
Stomachion pieces, with no gaps and nothing sticking out.

## Where it comes from

Caesius Bassus, Ausonius and Marius Victorinus name figures that are made with the
Stomachion's pieces, among them a sword, a tower, a cup and a gladiator. They do not say
how the pieces lie, and we have found no old drawing of the figures.

**Source of the shape:** the outlines are adapted from
[a drawing by Meisenstrasse](https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg)
on Wikimedia Commons, which is under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), so the outlines are too.
The drawing does not show the pieces, so how each one lies is our own work. For eight of
the thirteen figures the pieces cannot make the drawn outline exactly, so a search found the
fillable shape that covers most of it. The license asks for credit, and for the same license
on the outlines.

## How to play

Every piece can be turned over. Each figure has notches and points, so none is convex, and
the pieces must fit around them. The thirteen figures show things such as a boar, an
elephant, a ship and a crouching hunter, and each one takes all fourteen pieces.

## The idea

The pieces are those of the Stomachion, and their total area, $144$ square units, is the
area of every figure. A fill therefore uses every piece, with nothing left over.
`,v=`**Half Stomachion** is a puzzle of seven pieces, taken from one side of the Stomachion
board: fill each room with all seven, with no gaps and nothing sticking out.

## Where it comes from

Archimedes is said to have written about the Stomachion, more than 2200 years ago. The
Stomachion is a square of 12 by 12 cut into fourteen pieces, seven on each side of its
middle. Half Stomachion uses the seven pieces of one side only. The sail and the fin are
on both sides, so each half has one of each, and the full square has two of each.

## How to play

Every piece can be turned over, and each click of the turn button moves a piece a quarter
turn. The eleven rooms come in two groups: six take the pieces of the right half, and five take
those of the left. Every room is convex, so none has a notch.

## The math

The square has area $12 \\times 12 = 144$, so each half has area $\\frac{144}{2} = 72$.
Every room in this game has that area, so the seven pieces of a half fill its room
exactly.

The sail and the fin come in pairs in the full square, so its fourteen pieces make twelve
shapes. The two halves together use all twelve.
`,k=`**Two Squares** is the Stomachion on a board twice as wide, and you fill that board with
its pieces, leaving no gap.

## Where it comes from

Archimedes is said to have written about the Stomachion more than 2200 years ago. His text
is known in Arabic, where the board is a square, and in part in Greek, where the figures
agree better with a board of two squares side by side (R. Netz, F. Acerbi and N. Wilson,
"Towards a Reconstruction of Archimedes' Stomachion", SCIAMVS 5, 2004, note 32). Heinrich
Suter drew the cut of the Arabic text in 1899. The boards of this game use that same cut,
stretched to twice its width.

## How to play

The pieces can be turned over. Four boards use only the seven pieces of one side of the
cut. The left seven fill a square and a parallelogram, and the right seven fill a square and
a hexagon, each of area 144. The other six boards use all fourteen pieces. Their shapes are a
rectangle, a diamond, a triangle, a pentagon and two hexagons, each with the area of two
squares.

## The math

Stretching a figure by 2 in one direction keeps its straight edges and its parallel sides,
and it doubles every area. So the stretched pieces still fit together with no gap. The
square of the Stomachion has area $12 \\times 12 = 144$, and the two-square board has area
$24 \\times 12 = 288$, exactly twice as much.

The seven pieces of one side cover half of the square. Stretched, they cover a whole square
of the board, so each side of the cut makes one square.
`,y=`**Stomachion** is a puzzle of fourteen pieces: fill each room with all fourteen, with no
gaps and nothing sticking out.

## Where it comes from

Archimedes is said to have written about this puzzle, more than 2200 years ago. The
fourteen pieces cut a square of 12 by 12, seven on each side of its middle.

The outlines of the Stomachion Figures are adapted from
[a drawing by Meisenstrasse](https://commons.wikimedia.org/wiki/File:OstomachionFigures.jpg)
on Wikimedia Commons, and are under the same license,
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## How to play

The rooms are shapes of the same area, and each one takes all fourteen pieces. Every piece
can be turned over, and each click of the turn button moves a piece a quarter turn. Three
rooms have notches: the corner, the steps and the T. The other rooms are convex. The rooms
are ordered from the most fillings to the fewest, so the harder ones come last.

## The math

The square has area $12 \\times 12 = 144$, and every room has the same area, so the
fourteen pieces fill each one exactly. Two shapes come in pairs, the sail and the fin, so
the fourteen pieces make twelve shapes.

Not counting one again when the square is turned or mirrored, it has 536 fillings, as Bill
Cutler found by computer in 2003. Our engine counts 2,724 for the corner and 20 for the
hexagon in the same way.
`,q=`**Tangram Figures** is a set of picture outlines: fill each one with all seven tangram
pieces, with no gaps and nothing sticking out.

## Where it comes from

Six of these figures come from Henry Ernest Dudeney's *Amusements in Mathematics* (1917):
the March Hare, the Hatter, Napoleon, the stork, and two men of his paradox. Both men are
made of all seven pieces, but only one has a foot. The other has a larger body, by just as
much.

Hoffmann's *Puzzles Old and New* (1893) gives the other seven: five Caricature puzzles and
two Anchor puzzles. Their outlines follow the printed figures, not their exact edges.

## How to play

Every figure has notches and points, so none is convex, unlike the rooms of the Tangram
game. Fill each figure with all seven pieces. As in that game, only the parallelogram can
be turned over, and each click of the turn button moves a piece 45 degrees.

## The idea

The pieces are those of the Tangram game, and each figure has the same area as the seven
together. A full fill therefore leaves no space over. Wang and Hsiung's count of thirteen,
from 1942, covers only convex shapes, so these figures are not part of it.
`,T=`**Tangram** is a puzzle of seven pieces: fill each room with all seven, with no gaps and
nothing sticking out.

## Where it comes from

The tangram is said to come from China, where it is called *qiqiaoban*, the seven boards
of skill. Its seven pieces are cut from one square. Every room in this game is a shape
that the same seven pieces fill exactly, so each room has the area of the pieces together.

## How to play

The pieces are two large triangles, one medium triangle, two small triangles, a square and
a parallelogram. Only the parallelogram can be turned over. A click of the turn button moves
a piece 45 degrees, which suits these angles. The thirteen rooms include a square, a triangle,
a trapezoid and four hexagons. Every room is convex, so no room has a notch and every
corner points outward.

## The math

The two large triangles together make half of the whole square. The medium triangle, the
square and the parallelogram each make an eighth, and each small triangle makes a
sixteenth. Added up, the areas give
$2 \\cdot \\frac{1}{4} + 3 \\cdot \\frac{1}{8} + 2 \\cdot \\frac{1}{16} = 1$.

The parallelogram is the only piece with no line of symmetry. Each of the other six looks
the same in a mirror, so flipping one would change nothing. That is why only the
parallelogram can be turned over.

In 1942, Wang and Hsiung showed that exactly thirteen convex shapes can be made with all
seven pieces. The thirteen rooms of this game are all of them.
`,$=`**Triangles in a Circle** asks you to fit equal triangles into the smallest circle known to hold
them. The triangles have three equal sides, and the ten levels have 3 to 28 of them.

## Where it comes from

Erich Friedman collects these packings on his web site, the Packing Center, and found those for
3, 4 and 7 triangles himself in 1997. David W. Cantrell found those for 9, 11 and 12 between
2002 and 2012. In 2019 Haym Hirsh found one for 19: a pinwheel of 18 around a single triangle in
the middle. Three are new, all from 2026: Jonathan Viquerat's for 10, Jake Loyd's for 14 and
Thomas Schadt's for 28. None is proved to be the best.

Iota's team obtained the solutions for three and for four triangles with a computer search,
while developing this game. For the others, the places of the pieces are from the data of
[Packing Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

The triangles turn to any angle, and there is no straight wall to line them up with. In some
levels they stand around the circle like petals, each one turned a little from the next.

## The math

Six triangles are the easy case, and so have no level: they meet at a point and make a hexagon,
in a circle whose radius is one side. A seventh breaks the pattern. The smallest circle known
for seven is about 1.152 sides in radius, and in it the triangles lie at seven different angles.

## References

- Erich Friedman, *Erich's Packing Center*: [Triangles in
  Circles](https://erich-friedman.github.io/packing/triincir/).
- Packing Arena, its records of [triangles in a
  circle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/triincir).
`,A=`**Triangles in a Square** asks you to fit equal triangles into the smallest square known to hold
them. The triangles have three equal sides, and the eight levels have 3 to 20 of them.

## Where it comes from

Erich Friedman collects these packings on his web site, the Packing Center, and found those for
4, 5 and 6 triangles himself in 1996. David W. Cantrell found the one for 14 in 2002, and
Maurizio Morandi those for 9 and 11 in 2008. Ian Watson found the one for 20 in 2026.

None is proved yet to be the best. For three triangles Omer Zalman published a proof in 2026,
but others have still to review it.

Iota's team obtained the solutions for 3 to 6 triangles with a computer search, while developing
this game. For the others, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

The triangles turn to any angle. Their corners are 60 degrees and the square's are 90, so they
never fill a corner of the square. The best packings mix directions: a few triangles along one
wall, a few along another, and some that line up with nothing.

## The math

Even one triangle does better turned. Standing on its side, a triangle of side 1 needs a square
of side 1. Turned by 15 degrees, it fits in a square of side

$$\\frac{\\sqrt{6}+\\sqrt{2}}{4} \\approx 0.966.$$

A triangle of side 1 has area $\\frac{\\sqrt{3}}{4}$, so $n$ of them need a square of side at
least $\\sqrt{\\frac{\\sqrt{3}}{4}\\, n}$. For six triangles that is about 1.612, but the smallest
square known has side $\\frac{9-3\\sqrt{3}}{2} \\approx 1.902$.

## References

- Erich Friedman, *Erich's Packing Center*: [Triangles in
  Squares](https://erich-friedman.github.io/packing/triinsqu/).
- Omer Zalman, [Three unit equilateral triangles in a
  square](https://github.com/ChungusLord123/three-triangles-in-a-square) (2026).
- Packing Arena, its records of [triangles in a
  square](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/triinsqu).
`,P=`**Triangles in a Triangle** asks you to fit equal triangles into the smallest triangle of the
same shape known to hold them. Its seven levels have 5 to 21 triangles.

## Where it comes from

Erich Friedman collects these packings on his web site, the Packing Center. He found those for
10 and for 11 triangles himself in 1997, and proved that the smallest triangle for five has a
side of $1+\\sqrt{3}$, about 2.732 times one triangle's side. David W. Cantrell found the one for
12 in 2007, and Maurizio Morandi those for 6, 13 and 21 in 2008. All but the one for five are
the best known, with no proof.

Iota's team obtained the solutions for 5, 6, 10 and 12 triangles with a computer search, while
developing this game. For the others, the places of the pieces are from the data of [Packing
Arena](https://github.com/Darkstorme697/PackingArena-Verify), under [CC BY
4.0](https://creativecommons.org/licenses/by/4.0/).

## How to play

The triangles turn to any angle, and in every level a few lie turned to fit. Each container is
the smallest known for its count, so a level asks you to match a record.

## The math

The $n$ unit triangles need a side of at least $\\sqrt{n}$, since
the areas compare directly. A triangle of side 3 can be cut into nine unit triangles,
six facing one way and three the other. Yet six triangles fit in a triangle of side
about 2.977, just under 3.

## References

- Erich Friedman, *Erich's Packing Center*: [Triangles in
  Triangles](https://erich-friedman.github.io/packing/triintri/).
- Packing Arena, its records of [triangles in a
  triangle](https://github.com/Darkstorme697/PackingArena-Verify/tree/main/data/records/triintri).
`,_=`**Two Sizes** asks you to pack large and small disks into a circle or a square, with
gaps allowed. Its 16 levels hold from 4 to 13 disks: seven levels use a circle and nine
use a square.

## Where it comes from

Equal disks have been studied for a long time. Mixing two sizes is a different question. Erich
Friedman asked it in his Math Magic of October 2005: with so many disks of one size and so many
of another, how much of a circle can they cover? His readers sent in the best packings they
could find.

Iota's team obtained the solutions of all 16 levels with a computer search, while developing
this game. None is proved to be the best. In the seven circle levels, the disks have the same
total area as the best ones in Friedman's table.

## How to play

Each level says how many large and how many small disks it has. A disk looks the same at
any angle, so turning does nothing: only where each disk goes matters. Each container is
the best packing that the search found. No one has shown that a smaller container is
impossible, so a level is a challenge to match it.

## The math

A disk of radius $r$ has area $\\pi r^2$. The disks' total area can never be more than
the container's, and the rest is gap. Even the densest pattern of equal disks covers
only $\\frac{\\pi}{2\\sqrt{3}} \\approx 0.907$ of a plane.

With two sizes, the small disks can sit in the gaps between the large ones. The question
is how to place both sizes so that the gaps are as small as possible. A computer search
can show that a packing exists. Showing that none is better is much harder, and these
levels do not claim it.

## References

- Erich Friedman, [Math Magic, October
  2005](https://erich-friedman.github.io/mathmagic/1005.html), Problem 1: circles of two sizes
  in a circle.
`;export{e as A,_,P as a,A as b,$ as c,T as d,q as e,y as f,k as g,v as h,b as i,w as j,p as k,f as l,g as m,m as n,u as o,d as p,c as q,l as r,h as s,r as t,o as u,i as v,s as w,t as x,a as y,n as z};
