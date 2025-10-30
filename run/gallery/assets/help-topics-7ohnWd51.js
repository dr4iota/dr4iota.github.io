const e={usage:`The gallery opens on **The Lobby**. Its first row, **Continue**, holds what you opened last;
**Featured** has picks from every app; then each app has a row of its own, with **Show all**
for the rest. Pick a picture to open it in its app.

**My Wallet**, in the installed app, is where the gallery's purchases are: **Unlimited Import
& Export**, and the **Patron Pass**, which includes everything paid, now and in the future.
Each is paid once and owned in every app of the gallery.

### Around the gallery

The ☰ side menu starts with the gallery's own pages: **The Lobby**, where every app begins,
**My Studio** and, in the installed app, **My Wallet**. Under them, the app you are in lists
its own items, and each other app has a row that opens it. In the installed app, the Home
button goes back to the Lobby.

### The Controls pane

The Controls pane sits beside the art, or below it on an upright screen, and the header's
panel button moves it to the other side. Its **Coloring** row opens the coloring page, and
**‹ Controls** comes back.

### Coloring

The coloring page has a tab for each region of the art. In each, choose a fill from the
palettes, the same in every app, and your own. The last tile, **New or manage…**, makes a
palette of your own from the one in place, or opens one of yours to edit, the art showing
each change. Under **Texture**, a picture, one of your drawings or a pattern can lie over
the region.

### My Studio

My Studio keeps what you color the art with, the same in every app, in four tabs:
**Palettes**, yours above the built-in ones; **Pictures**, your own (imported in the
installed app) above the ones that come with the gallery; **Drawings**, made with its
drawing tool; and **Colorings**, saved from a fractal, to open again.

### Export and share

**Export image**, the button at the top left of the art or the header's **Sharing** menu,
saves the view as a picture. Choose its aspect, from the screen's to a wallpaper's, its size,
and JPEG or PNG, with a title and credits if you like. An export at the natural size is
always free; other sizes use the free exports, until Unlimited Import & Export lifts the
limit.

**Share link**, in the same menu, shares a link to exactly what you see, or copies it:
whoever opens it arrives at the same art, view and colors.

### Full screen and theme

The full-screen button on the art shows it alone; **Esc** or the button again brings the
rest back. The sun or moon in the header switches between the light and the dark theme.
`,essay:`## Where fractals meet tilings

Two apps of this gallery look like opposites. Fantastic Fractals shows shapes with endless
detail: zoom in, and there is always more. Tiling Kaleidoscope shows patterns made of one tile,
repeated with no gaps and no overlaps. Yet many of their pictures are made the same way, by a
few simple moves repeated without end, and at the edge of a circle the two meet. This is the
story of that meeting.

### A few moves, repeated

Stand two mirrors at an angle and look between them: one object becomes a ring of copies. That
is a kaleidoscope. Put mirrors along all the sides of a small triangle and the copies never
stop: the triangle is reflected in its sides, the reflections in theirs, and so on, until the
copies cover the whole floor. Every tiling in Tiling Kaleidoscope is made this way, from one
small piece and the mirrors along its sides.

A mirror keeps sizes: a reflected tile is just as big as the tile. So the copies spread out
side by side, and the result is a pattern that repeats.

Many fractals come from repeated moves too, but from moves that shrink. Sierpiński's triangle
is three half-size copies of itself; each copy holds three smaller ones, and so on forever.
Because every move makes things smaller, the copies do not spread out across the floor. They
pile up inside one another, and the detail never ends.

So a tiling and a fractal can follow one recipe, a few moves repeated, and the difference is
in the moves. Moves that keep sizes make tilings. Moves that shrink make fractals.

### Round mirrors

One kind of mirror shrinks. Reflecting in a circle, called *inversion*, swaps the inside of
the circle with the outside. Points on the circle stay where they are, points near its
center go far away, and far points come close to the center. A shape outside the circle is
shrunk into it, and the farther away it was, the smaller it gets. Yet a round mirror, like a
flat one, keeps angles: two curves that cross at some angle still cross at that angle after
the reflection.

The family *Circles and mirrors* in Fantastic Fractals is built from round mirrors. In the
*Apollonian limit set*, four touching circles reflect a point back and forth until it lands in
a gap between them. In *Indra's pearls*, pairs of disks squeeze the outside of one disk into
the other. In *Lattice pearls*, four flat mirrors around a square would tile the floor with
squares, the box of mirrors that Tiling Kaleidoscope calls *Rectangles*, and one round mirror
inside the square turns that tiling into pearls within pearls.

Both even draw their pictures the same way. Neither keeps a list of tiles or copies.
For every pixel, the program follows the mirrors backward until the point lands in one master
piece: the tile, in Tiling Kaleidoscope, or the space between the circles, in Fantastic
Fractals. The pixel is then colored by where it landed and how many steps it took.

### Mirrors in the Poincaré disk

Tiling Kaleidoscope's curved tilings use round mirrors too. In the Poincaré disk, the straight
lines of the hyperbolic plane are drawn as arcs of circles that meet the rim at right angles,
or as straight lines through the center. A mirror along such a line is, on the screen, a
reflection in that circle or line. Reflect a triangle in those mirrors again and again, and
the copies fill the disk, smaller and smaller toward the rim, which they never reach.

So the curved tilings and the circle fractals are made by the same kind of moves. **Henri
Poincaré** saw this in the early 1880s. He named the groups of such moves that keep one circle
in place, as a tiling of the disk does, after **Lazarus Fuchs**: *Fuchsian groups*. The wider
family, which need not keep any circle in place, he named after **Felix Klein**: *Kleinian
groups*. A tiling of the disk is a picture of a Fuchsian group, and Indra's pearls and the
Apollonian gasket are pictures of Kleinian groups.

### The limit

Where do the copies go? In a tiling of the Poincaré disk they crowd toward the rim, and the
rim is the group's *limit set*: the place the copies approach without end. For a tiling it is
a smooth circle.

For a fractal, the limit set is the picture itself. In Indra's pearls, where the disks are
apart, it is a dust of points: the pearls. In the Apollonian limit set it is a lace of
circles. Look inside one circle of that lace: the gap between the circles and its copies are
curved triangles with their corners on that circle, and they tile it the way Tiling
Kaleidoscope's curved tilings fill the Poincaré disk. Here a fractal is made of tilings.

**David Mumford**, **Caroline Series** and **David Wright**, in their book *Indra's Pearls*,
follow the pearls further than Fantastic Fractals does. Bring the disks together until they
touch, and the dust can join into one closed curve. If every disk crosses one circle at right
angles, that curve is the circle itself, and inside it lies a tiling of the hyperbolic plane.
Move the disks off that circle, and the curve crinkles at every scale into a fractal. A tiling
and a fractal turn out to be two ends of one family.

### Escher's Circle Limit

One artist came to this meeting point from the side of the tilings. In 1958 the geometer
**H. S. M. Coxeter** sent **M. C. Escher** a paper with a drawing of a tiling of the Poincaré
disk, and Escher made four prints from it, *Circle Limit I* to *IV* (1958 to 1960). The fish
of *Circle Limit III* and the angels and devils of *Circle Limit IV* shrink toward the rim, row
after row, and never reach it. The
circle in his title is the rim, the limit the shapes approach, and the limit sets of the
fractals are named for the same idea: where the copies go.

### Things to try

1. In Tiling Kaleidoscope, open \`{7,3}\` Heptagons in the Poincaré disk and watch the tiles
   crowd toward the rim. Then open Indra's pearls in Fantastic Fractals and watch the copies
   crowd into the disks.
2. In Lattice pearls, drag the disk's **Rim** point toward its **Center** until the disk is
   tiny: the picture is almost a plain tiling of squares. Make the disk bigger, and the
   pearls grow.
3. Open the Apollonian limit set and zoom in on one circle of the black lace. Find the curved
   triangles with their corners on its rim.

Both apps show one idea from two sides: a few moves, repeated without end. Keep the sizes and
you get a tiling; shrink them and you get a fractal; and in a circle you can have both.
`,about:`Iota's Math Art Gallery is a small gallery of mathematical images you can explore:
Fantastic Fractals, from the Mandelbrot set and Julia sets to dragons, gaskets and
Indra's pearls, Tiling Kaleidoscope, for tiling patterns and symmetry on flat and
curved planes, and Collide and Rebound, for the patterns that colliding pieces draw.

### Features

#### Fantastic Fractals

- See circles pack into Apollonian gaskets and reflect one another into Indra's pearls.
- Watch dragons, trees and snowflakes grow from smaller copies of themselves.
- Go past the Mandelbrot set to Siegel disks, the Hénon basin and Newton's method for sin z.
- Reshape a fractal by dragging its points right on the picture.
- Learn the math behind each fractal from its own page.

#### Tiling Kaleidoscope

- Travel through curved hyperbolic tilings whose horizon never comes closer.
- Sketch once and watch symmetry repeat every mark, on flat and curved planes.
- See the same curved world in seven different projections.

#### Collide and Rebound

- Send a fan of balls across circles, ellipses, stadiums and mushrooms, and watch order turn into chaos.
- Play pool with fifteen balls, or with squares, bars and triangles.
- Let a gas mix, find a door or clump, and color each piece by its speed.
- Smash walls of blocks, and send a hit through a chain.
- Shoot by pulling back, by a swipe or at a target.
- Change the table, the bounce and the friction, and see the same shot again.
`};export{e as helpTopicBodies};
