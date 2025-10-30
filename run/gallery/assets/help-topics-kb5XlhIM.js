const e={usage:`### Mouse Controls:

- **Pan:** Click and drag on an empty area of the fractal view to move the view.
- **Zoom:** Use the scroll wheel to zoom in and out.
- **Reset View:** Double-click on an empty area of the fractal view to reset
  the pan and zoom to their original values.

Some visualizations may feature control points, each representing a
complex parameter. If not visible, hover over or single-click the fractal view
to show them. A grid, axis, and other info may also appear. All these
elements will automatically hide after a few seconds of inactivity.

- **Move complex parameter:** Click and drag a control point to move it.
- **Reset complex parameter:** Double-click a complex parameter to reset its position.
- **Add complex parameter:** Long-press on an empty area to add a new complex parameter.
- **Remove complex parameter:** Long-press on an existing complex parameter to remove it.

### Touch Controls:

- **Pan:** Drag with one finger on an empty area of the fractal view to move the
  view.
- **Zoom:** Pinch with two fingers to zoom in and out.
- **Reset View:** Double-tap on an empty area of the fractal view to reset the
  pan and zoom to their original or best-fit values.

Some visualizations may feature control points, each representing a
complex parameter. If not visible, tap anywhere on the fractal view to show them.
A grid, axis, and other info may also appear. All these elements will
automatically hide after a few seconds of inactivity.

- **Move complex parameter:** Drag a control point to move it.
- **Reset complex parameter:** Double-tap a complex parameter to reset its position.
- **Add complex parameter:** Long-press on an empty area to add a new complex parameter.
- **Remove complex parameter:** Long-press on an existing complex parameter to remove it.

Fantastic Fractals has two places to work: the picture, where you move around and drag a fractal's
points, and the Controls pane, with its sliders and colors.

### Choosing a fractal

The side menu lists the fractals in three families: *Mandelbrot and menagerie*, *Trees and
dragons* and *Circles and mirrors*. Each fractal has its own page in the Help menu.

### Parameters

- **Sliders** tune the fractal's parameters, which can change its shape completely.
- **Complex parameters** show as points on the picture and as numbers in the pane. Drag a
  point to change one. Where their number can change (the tree's branches, Newton's roots,
  the polynomials' coefficients, Indra's disks, which go in pairs), long-press empty space to
  add one, or a point to remove that one; a slider that counts them, such as Branches,
  follows.
- **Slowdown**, where a fractal's points are sensitive (Julia sets, the tree), makes a
  dragged point move only a fraction of the way the cursor does, 1/N at N, to tune it
  precisely.

### Colors

The coloring page has a tab for each region, named for what it colors:

- **Outside**, the points that escape, and **Inside**, the ones that never do, for most of
  *Mandelbrot and menagerie*; one region, **Shapes**, for Newton's method, Newton for sin z,
  Magnet and Nova.
- **Shapes**, and the **Background** where no copy lies, for *Trees and dragons*.
- **Circles**, and the **Background** outside the packing, for the circle packings.
- **Tiles**, and the **Background** or the **Pearls**, for the fractals made by reflecting
  in circles.

In each, pick a palette and under it set \`a·t + b\`, its scale and shift, or one color (the
inside may be either; the background is one color). A texture lies over the whole plane, or a
copy of it in each part of the art: each escape band's cell (**Bands**: Mandelbrot, Julia and
their polynomial relatives), each circle (**Circles**), each copy (**Copies**) or each tile
(**Tiles**). It shows as it is, darkening the colors, or as their light and dark; *recolor*
shows it in the palette's own colors, and its sliders zoom, turn and move it. **New or
manage…** is the last tile of the first region's palettes.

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
`,colorscheme:`## The Art and Science of Fractal Coloring

### Introduction

Fractals are mathematical objects of infinite detail and complexity. Visualizing a fractal involves creating a two-dimensional image from its abstract mathematical definition. This process typically uses an iterative calculation for each point, represented by its coordinates $(x, y)$ or as a complex number $z = x + iy$. The result of this calculation for each point is a scalar value, $t = t(x, y)$, which we then use to determine a color. Our creative task is to transform this numerical value $t$ into a visually appealing color.

For many well-known fractals, like the Mandelbrot set, the iterative calculation determines whether a point belongs to the set or "escapes" to infinity.
-   If the point does not escape (meaning it is inside the set after a maximum number of iterations), we can assign it a special color. This is often black, representing a "black hole" from which no point can escape.
-   If the point escapes, we record the number of iterations it takes to do so. This number, often processed through a logarithmic function for better visual distribution, becomes the value $t$.

The core of fractal coloring is defining a function that maps the continuous value $t$ to a color in a color space, typically RGB (Red, Green, Blue). This document explores several mathematical models for creating these color schemes, from simple linear gradients to elegant, periodic paths in 3D color space.

### A General Concept: The Pacing Function

All our coloring models share a common concept: a **pacing function**. This function transforms the raw fractal value $t$ into a new parameter, let's call it $\\tau$, which then drives the color generation. This mechanism allows us to control the speed and "feel" of the color transitions.

The most common pacing function is a power function:
\`\`\`math
\\tau = t^\\alpha
\`\`\`
where the **Pacing Exponent**, $\\alpha$, adjusts the gradient's feel:
-   $\\alpha = 1$: Linear pacing, creating a uniform gradient.
-   $\\alpha < 1$: Colors change quickly for small values of $t$ and then slow down.
-   $\\alpha > 1$: Colors change slowly at first for small $t$ and then accelerate.

To create more complex and rich color schemes, we can apply this pacing function independently to each of the R, G, and B channels. This is achieved by using a vector of exponents $\\bm{\\alpha} = (\\alpha_R, \\alpha_G, \\alpha_G)$, which produces a vector of paced values $\\bm{\\tau} = (t^{\\alpha_R}, t^{\\alpha_G}, t^{\\alpha_B})$. Some models use a scalar $\\alpha$, while others use a vector $\\bm{\\alpha}$ for more fine-grained control. Note that in this essay, we use bold letters for 3D vectors.

### Color Scheme Models

We employ several models to generate colors. The simplest models apply a function to each color channel independently, while more sophisticated models create colors that follow a continuous path in 3D RGB space.

#### Linear Model

This is the most straightforward model, creating a linear gradient between two colors. The color for each channel is calculated independently, allowing for different transition speeds for red, green, and blue.

The formula for the final color uses vector notation. All operations are performed component-wise:
\`\`\`math
\\bm{\\chi}(t) = \\bm{A} t^{\\bm{\\alpha}} + \\bm{B}
\`\`\`
-   $t^{\\bm{\\alpha}}$ is a shorthand for the vector $(t^{\\alpha_R}, t^{\\alpha_G}, t^{\\alpha_B})$.
-   The pacing exponent $\\bm{\\alpha} = (\\alpha_R, \\alpha_G, \\alpha_B)$ is a vector, allowing different pacing for each color channel.
-   $\\bm{A}$ (scale) and $\\bm{B}$ (base) are 3D vectors representing RGB colors.

To make configuration intuitive, we define the scheme using two endpoint colors:
-   $\\bm{C}_0$: The color at $t=0$.
-   $\\bm{C}_1$: The color at $t=1$.

The parameters $\\bm{A}$ and $\\bm{B}$ are then derived as follows:
-   At $t=0$, the formula gives $\\bm{C}_0 = \\bm{B}$ (assuming positive exponents). Thus, $\\bm{B} = \\bm{C}_0$.
-   At $t=1$, we have $\\bm{C}_1 = \\bm{A} + \\bm{B}$. Thus, $\\bm{A} = \\bm{C}_1 - \\bm{B} = \\bm{C}_1 - \\bm{C}_0$.

##### Intuitive Explanation

Think of this as mixing two paint colors. You pick a starting color ($\\bm{C}_0$) and an ending color ($\\bm{C}_1$), and the computer generates a smooth gradient between them. The vector exponent $\\bm{\\alpha}$ is a fun twist: it lets you control how the red, green, and blue components transition independently, creating a more dynamic gradient than a simple linear blend.

#### Cosine Model

This model generates smooth, periodic color waves using the cosine function.

The underlying formula is:
\`\`\`math
\\bm{\\chi}(t) = \\bm{C}_\\odot + \\bm{S} \\cos(2\\pi (\\bm{\\nu} t^\\alpha + \\bm{\\phi}))
\`\`\`
where:
-   $\\bm{C}_\\odot$ (center) and $\\bm{S}$ (scale/amplitude) are 3D RGB vectors.
-   $\\bm{\\nu}$ (frequency) and $\\bm{\\phi}$ (phase, with each component varying between 0 and 1) are also 3D RGB vectors.
-   The \`cos\` function is applied component-wise.
-   In this model, the pacing exponent $\\alpha$ is a scalar.

For easier use with color pickers, we configure the scheme by defining two colors that bound the wave:
-   $\\bm{C}_1$: The color at the trough of the wave (when the cosine component for each channel is -1).
-   $\\bm{C}_2$: The color at the peak of the wave (when the cosine component for each channel is 1).

The center ($\\bm{C}_\\odot$) and scale ($\\bm{S}$) vectors are then derived from these two colors:
-   $\\bm{C}_1 = \\bm{C}_\\odot - \\bm{S}$
-   $\\bm{C}_2 = \\bm{C}_\\odot + \\bm{S}$

Solving this system gives:
-   $\\bm{C}_\\odot = (\\bm{C}_1 + \\bm{C}_2) / 2$
-   $\\bm{S} = (\\bm{C}_2 - \\bm{C}_1) / 2$

This method is excellent for creating vibrant, pulsating color schemes.

##### Intuitive Explanation: Color Waves and Lissajous Curves

Imagine color that pulses in waves, like ripples on a pond. The cosine model uses the \`cos()\` function to create smooth, repeating cycles of color. The interesting part is that we have three waves—Red, Green, and Blue—each with its own frequency (from $\\bm{\\nu}$) and phase (from $\\bm{\\phi}$).

When you combine these three independent waves, the final color follows a complex 3D path through color space. This path is a **Lissajous curve**. Our Cosine model generates a 3D Lissajous curve in the world of colors, which is why it can produce such rich and intricate patterns.

![Lissajous Curve](https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Lissajous_curve_3by4.svg/250px-Lissajous_curve_3by4.svg.png)

You can learn more about Lissajous curves on [Wikipedia](https://en.wikipedia.org/wiki/Lissajous_curve).

#### Elliptical Model

This model creates a sophisticated color scheme by making the colors travel along an elliptical path in 3D RGB space. In this model, the pacing exponent $\\alpha$ is a scalar.

The general parametric equation for an ellipse in 3D space is:
\`\`\`math
\\bm{\\chi}(t) = \\bm{C}_\\odot + \\bm{A} \\cos(2\\pi(t + \\phi)) + \\bm{B} \\sin(2\\pi(t + \\phi))
\`\`\`
Here, $\\bm{\\chi}(t)$ is the color for a given value $t$. $\\bm{C}_\\odot$ is the center of the ellipse in color space. The vectors $\\bm{A}$ and $\\bm{B}$ define the shape and orientation of the ellipse. $\\phi$ is a phase angle that determines the starting point on the ellipse.

##### Our Strategy: An Ellipse from Three Colors

Defining a 3D ellipse from scratch requires several parameters. To simplify configuration, we derive the entire ellipse from just **three** user-chosen colors, placed at strategic points along the path:
-   $\\bm{C}_0$: The color at $t=0$.
-   $\\bm{C}_1$: The color at $t=1/4$.
-   $\\bm{C}_2$: The color at $t=1/2$.

The period of the color cycle is 1. The crucial constraint is that the center of our ellipse, $\\bm{C}_\\odot$, is the midpoint of the line segment connecting $\\bm{C}_0$ and $\\bm{C}_2$:
\`\`\`math
\\bm{C}_\\odot = \\frac{\\bm{C}_0 + \\bm{C}_2}{2}
\`\`\`
This constraint simplifies the problem enough to define a unique ellipse from the three chosen points.

##### Deriving the Color Formula

By using our three points and the midpoint constraint, we can solve for the unknown parameters. Let $\\bm{C}'_0 = \\bm{C}_0 - \\bm{C}_\\odot$ and $\\bm{C}'_1 = \\bm{C}_1 - \\bm{C}_\\odot$.

First, we find the starting angle $\\theta_0 = 2\\pi \\phi$ of the ellipse:
\`\`\`math
\\theta_0 = \\frac{1}{2} \\operatorname{atan2}\\left(2 (\\bm{C}'_0 \\cdot \\bm{C}'_1), |\\bm{C}'_1|^2 - |\\bm{C}'_0|^2\\right)
\`\`\`
The phase shift is then $\\phi = \\theta_0 / (2\\pi)$.

Next, we solve for the ellipse axes vectors, $\\bm{A}$ and $\\bm{B}$:
\`\`\`math
\\begin{align}
\\bm{A} = \\bm{C}'_0 \\cos\\theta_0 - \\bm{C}'_1 \\sin\\theta_0 \\
\\bm{B} = \\bm{C}'_0 \\sin\\theta_0 + \\bm{C}'_1 \\cos\\theta_0
\\end{align}
\`\`\`
Note that the Elliptical model can be seen as a special case of the Cosine model where all channels have the same frequency, forcing the Lissajous curve into a simple ellipse. However, configuring it with three points on the ellipse is often more intuitive.

##### Intuitive Explanation: The 3-Color Trick

Defining a 3D ellipse can be complicated. Asking a user to pick all the required parameters would be confusing! So, we use a clever trick. We only ask for **three colors** and arrange them at special positions: the start, the quarter-way point, and the halfway point of the color cycle. By also enforcing that the ellipse's center is the midpoint between the first and third colors, we can construct a unique and beautiful color path.

#### Advanced Elliptic with Damping

We can introduce more parameters for even greater control, allowing for spirals and other dynamic effects. The final, complete formula is:
\`\`\`math
\\bm{\\chi}(t) = \\bm{C}_\\odot + e^{-\\beta t} \\left( \\bm{A} \\cos(2\\pi (\\nu t^\\alpha + \\phi)) + \\bm{B} \\sin(2\\pi (\\nu t^\\alpha + \\phi)) \\right)
\`\`\`
where
-   The pacing exponent $\\alpha$ is a scalar;
-   The parameter $\\nu$ is the frequency and $\\phi$ is the phase, both of which are scalars;
-   The parameter $\\beta$ is the **Damping Factor**, which creates an exponential decay effect.

A non-zero damping factor will create a spiral trajectory in the RGB color space.
-   If $\\beta > 0$, the ellipse shrinks as $t$ increases, causing the colors to spiral inwards towards the center color $\\bm{C}_\\odot$. This can create a sense of depth.
-   If $\\beta < 0$, the ellipse expands, with colors spiraling outwards.
-   If $\\beta = 0$, there is no damping, and the colors remain on the original ellipse path.

By playing with these parameters, you can generate an enormous variety of beautiful and complex color schemes for your fractals.

#### Stops

A stops palette is no formula at all: a few colors placed along the strip, at positions
between 0 and 1, blended in straight lines between neighbors and held flat beyond the ends.
Two stops at the same position make a hard edge, so a palette of separate bands, like
*Stained*, is a list of pairs; *Harbor* blends five colors smoothly.

### Where a value lands: $a \\cdot t + b$

Each point's number $t$ is placed along the palette as $\\tau = a\\,t + b$ before its color is
read. The spread $a$ runs through the palette faster (above 1) or slower (below 1); the shift
$b$ slides the colors along it. Both sit in the control panel, one tap under the palettes.
`,essay:`## A Short History of Fractals

Have you ever looked at a snowflake up close, or noticed how a fern's leaves look like tiny
versions of the whole plant? That repeating, "pattern inside a pattern" idea is what fractals
are all about. Every picture in this app is one, and they come from three different corners of
mathematics: shapes made of smaller copies of themselves, circles packed inside circles, and
formulas applied over and over. This is the story of how each was found.

### Early Clues

Long before anyone had the word *fractal*, mathematicians were stumbling onto strange shapes
that didn't fit the neat rules of geometry. Around 1900, people like **Georg Cantor**, **Helge
von Koch**, and **Giuseppe Peano** started drawing odd curves and sets. These shapes were
puzzling because they were jagged, infinitely detailed, or didn't seem to follow the normal
rules of lines, squares, and circles. At the time, most mathematicians thought of them as
"monsters" or curiosities rather than something useful.

* **Cantor Set (1883):** Imagine starting with a line, cutting out the middle third, and then
  doing the same to every piece left, over and over. What remains is tiny dust-like points.
* **Koch Snowflake:** In 1904 von Koch built a curve by adding a little triangle to the middle
  of a line, then to every new side, again and again. Do it to the three sides of a triangle
  and you'll get a snowflake-like shape with an infinitely long edge!

### Copies of Copies

The monsters had something in common: each is made of smaller copies of itself. In 1915
**Wacław Sierpiński** took a triangle, kept three half-size copies of it, then three copies of
each copy, and so on forever. Turn the copies as you go and you get his triangle's
[relatives](?item=sierpinski-relatives); put a copy on every corner of a polygon and you get
the [n-flakes](?item=n-flake), from Sierpiński's triangle again to an X of squares and a
pentaflake.

Curves can be built the same way. Bend a straight segment into two halves at a right angle,
bend each half the same way, and keep going: **Ernesto Cesàro** in 1906 and **Paul Lévy** in
1938 studied the curve this makes, the [Lévy C curve](?item=levy-curve). In the 1960s three
NASA physicists, **John Heighway**, **Bruce Banks** and **William Harter**, noticed that a strip
of paper folded in half again and again opens into a zigzag that never crosses itself. Its
limit is the [Heighway dragon](?item=heighway-dragon), which **Martin Gardner** made famous
in his *Scientific American* column in 1967.

Trees grow this way too. In 1942 the Dutch teacher **Albert Bosman** took the picture behind
Euclid's proof of the Pythagorean theorem, a right triangle with a square on each side, and
repeated it on every new square. The result is the Pythagoras tree, which the app draws as the
[windmill](?item=windmill). The [tree](?item=tree), whose branches repeat its trunk, and the
[T-square](?item=t-square), squares on the corners of squares, belong to the same family.

### Circles Inside Circles

The oldest idea in the app is more than two thousand years old. Around 200 BC, **Apollonius of
Perga** asked how to draw a circle that touches three given circles. In 1643 **René
Descartes** found a simple rule linking the sizes of four circles that all touch one another,
and in 1936 the chemist **Frederick Soddy** found it again and published it as a poem, *The
Kiss Precise*. Keep fitting a new circle into every gap between three touching ones and the
gaps never run out: that is the [Apollonian gasket](?item=apollonian-gasket). In 1938 **Lester
Ford** found a row of such circles hiding among the fractions, one circle for every fraction,
never overlapping: the [Ford circles](?item=strip-gasket).

Circles can also act as mirrors. Reflecting in a circle turns it inside out: points near the
center go far away, and far points come close. Other maps of the plane also take every circle
to a circle, such as one that squeezes the outside of one disk into another. In the 1870s and
1880s **Friedrich Schottky**, **Felix Klein** and **Henri Poincaré** studied what happens when
such maps are repeated again and again, and around 1900 Klein and **Robert Fricke** drew
pictures of it by hand. They could see that the pattern went on forever, getting finer and
finer, but they could draw only the first few steps. A century later, with computers, **David
Mumford**, **Caroline Series** and **David Wright** drew these pictures in full. They named
their book *Indra's Pearls* (2002), after the net of the god Indra in Buddhist philosophy,
which has a pearl at every knot, each reflecting all the others. Here are [Indra's
pearls](?item=indra-pearls), the [lattice pearls](?item=lattice-pearls), and the Apollonian
gasket once more, now as the [limit set](?item=apollonian-limit) of reflections in four
circles.

### Iterating a Formula

The third family begins with a question about guessing. **Newton's method** finds where a
formula equals zero by improving a guess again and again. In 1879 **Arthur Cayley** asked:
if you start from a complex number, which answer will the guesses lead to? For two answers he
found a simple rule. For three, he wrote that the problem seemed to be very difficult. It is:
the regions that lead to each answer meet along a boundary of endless detail, the
[Newton fractal](?item=newton).

Around 1918 two French mathematicians, **Pierre Fatou** and **Gaston Julia**, studied what
happens when one formula, such as $z^2 + c$, is applied over and over to complex numbers.
Julia, badly wounded in the First World War, won the grand prize of the French Academy of
Sciences for his paper in 1918. They proved deep theorems about the
sets now called [Julia sets](?item=julia) without ever seeing one: no one could compute that
many steps by hand. In 1942 **Carl Ludwig Siegel** proved that around some points such a map
does nothing more than turn, like a wheel: the [Siegel disks](?item=siegel).

Then the ideas came back from science. In 1976 the ecologist **Robert May** showed how wildly
a simple rule for the growth of a population can behave, the logistic map, which the
[Lambda](?item=lambda) fractal draws with complex numbers. The same year the astronomer
**Michel Hénon** chose the simplest map he could find in which points can settle onto a
*strange attractor*, a thin curve folded over and over on itself: the
[Hénon basin](?item=henon).

### The Word "Fractal"

In 1967 **Benoît Mandelbrot** asked a question that sounds simple: how long is the coast of
Britain? The answer depends on your ruler. The shorter it is, the more bays and inlets it
follows, and the longer the coast comes out, without any limit. In 1975 he gave such shapes a
name: **fractals**, from the Latin word *fractus*, meaning "broken" or "irregular."

Mandelbrot showed that fractals appear everywhere in nature: the branching of trees, the
outlines of mountains, the swirls of clouds, even in your own blood vessels. Instead of being
useless monsters, fractals turned out to be one of the best ways to describe the messy, rough
patterns of the real world. His book *The Fractal Geometry of Nature* (1982) made the word
known everywhere.

### Computers Make Them Beautiful

Before computers, drawing fractals by hand was almost impossible, since they repeat their
patterns over and over. With computer graphics, the formulas of Fatou and Julia could finally
be seen. Around 1980, working at IBM, Mandelbrot drew the map of all the Julia sets of
$z^2 + c$: the points $c$ whose Julia set is all one piece. In 1982 **Adrien Douady** and
**John Hubbard** proved that this map is itself all in one piece, though the first crude
printouts showed specks that seemed to float apart, and they named it the
[Mandelbrot set](?item=mandelbrot). It is a shape so rich that even today, people are still
discovering new details when they zoom in.

In 1985 the Mandelbrot set appeared on the cover of *Scientific American*, with a program
readers could type into their own computers, and in 1986 **Heinz-Otto Peitgen** and **Peter
Richter** published *The Beauty of Fractals*, with pictures that included formulas from the
physics of [magnets](?item=magnet1). People everywhere started trying formulas of their own:
higher powers in the [Multibrot sets](?item=mandelbrot-high), a mirror image in the
[Tricorn](?item=tricorn), an absolute value in the [Burning Ship](?item=burning-ship), and a
whole menagerie more.

### Usefulness of Fractals

Fractals aren't just pretty pictures. Scientists use them to understand things like
coastlines, lightning, galaxy clusters, and even the stock market. Engineers use fractal ideas
in antennas and image compression. Artists use them to make mesmerizing digital art.

### Last Words...

Fractals show us that the world isn't always smooth and simple. Nature likes to repeat itself
in surprising, beautiful ways, and fractals help us see that order inside the chaos.
`,about:`## Fantastic Fractals: an interactive fractal explorer

Fantastic Fractals (ιFractal) draws fractals live on your device, so you can pan, zoom and
reshape them while you look. It is one of the apps of the Math Art Gallery, beside Tiling
Kaleidoscope.

### What you can explore

- *Mandelbrot and menagerie*: Mandelbrot, Julia, Newton and many more, every point of the
  plane iterated until it escapes or converges, and colored by how its orbit behaves.
- *Trees and dragons*: trees, dragons, snowflakes and Sierpinski's relatives, built from
  smaller, turned copies of a seed that you drag.
- *Circles and mirrors*: Apollonian circle packings, and the pearl necklaces left by
  reflecting in circles again and again.

### How you explore

- Drag to move and pinch or scroll to zoom. An overlay shows the coordinates and the range
  of the view; double-click or double-tap empty space to reset it.
- Sliders tune each fractal's parameters. Where a fractal is defined by complex numbers,
  drag their points on the picture.
- The **Coloring** page, under the sliders, picks a palette for each region and can lay a
  picture or a pattern over it. Palettes of your own are kept in My Studio.
- The Controls pane sits beside the picture, or below it on an upright phone, and the
  header's panel button moves it to the other side.
- Share a link to exactly what you see, or save it as a picture with **Export image**.

### Learning the math

Every fractal has its own page in the Help menu: how it is made and what its parameters
do. *Math of Color Schemes* explains the palettes, and *A Short History of Fractals* tells
where fractals came from.

### Features

- See circles pack into Apollonian gaskets and reflect one another into Indra's pearls.
- Watch dragons, trees and snowflakes grow from smaller copies of themselves.
- Go past the Mandelbrot set to Siegel disks, the Hénon basin and Newton's method for sin z.
- Reshape a fractal by dragging its points right on the picture.
- Learn the math behind each fractal from its own page.

### What's next

#### Short\\-term

- More hand-picked locations and compositions, with greater variety in structure, scale, and mood.
- Curated parameter and color presets designed for striking visual results.
- Subtle continuous animations such as slow parameter oscillations, phase shifts, and breathing zooms.

#### Long\\-term

- Cinematic rendering with enhanced shading and depth cues for atmospheric results.
- (Creative collections) Save, organize, and revisit visual series and explorations.
- A shared gallery of featured and user-created views.
`};export{e as helpTopicBodies};
