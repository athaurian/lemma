---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 7
question_label: "T3"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 627 / book p. 613)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise T2"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q29"
has_diagram: false
---

## Problem

Using the exact solution $u(x, y)$ for the temperature distribution described in Exercise T2, use a graphing program to do the following:

(a) Plot the surface $z = u(x, y)$ in three-dimensional $xyz$-space in which $z$ is the temperature at the point $(x, y)$ in the square region.

(b) Plot several isotherms of the temperature distribution (curves in the $xy$-plane over which the temperature is a constant).

(c) Plot several curves of the temperature as a function of $x$ with $y$ held constant.

(d) Plot several curves of the temperature as a function of $y$ with $x$ held constant.

## Hint

The exact solution is
$$u(x, y) = \frac{8}{\pi}\sum_{m=1}^{\infty} \frac{\sinh[(2m-1)\pi x]\sin[(2m-1)\pi y]}{(2m-1)\sinh[(2m-1)\pi]}.$$
Keep a few terms for plotting and note its symmetries.

## Solution

The exact solution is
$$u(x, y) = \frac{8}{\pi}\sum_{m=1}^{\infty} \frac{\sinh[(2m-1)\pi x]\sin[(2m-1)\pi y]}{(2m-1)\sinh[(2m-1)\pi]},$$
which vanishes on three edges and equals $2$ on the fourth edge, $x = 1$. It is symmetric about the horizontal midline $y = 1/2$, where it is largest for each fixed $x$. Ten to twenty terms are plenty for plotting away from $x = 1$.

**(a) Surface.** The graph of $z = u(x,y)$ over the unit square is a smooth sheet pinned to $z = 0$ on three edges and rising to $z = 2$ along the edge $x = 1$. The surface is a curved ramp, nearly flat near $x = 0$ and steepest near $x = 1$, with a ridge along $y = 1/2$.

**(b) Isotherms.** A level curve $u(x,y) = c$ is symmetric about $y = 1/2$ and runs from the bottom edge to the top edge. Since $u$ increases with $x$ for each fixed $y$, the isotherms are roughly vertical curves that pile up near the hot edge $x = 1$, where the temperature changes fastest. The isotherm through the center is the curve $u = 1$.

**(c) Fixed $y$.** As a function of $x$ the temperature increases from $0$ to $2$. For $y = 1/2$ the curve rises steeply only near $x = 1$. For $y$ close to $0$ or $1$ the rise is spread more evenly, and $u$ stays small until closer to the hot edge.

**(d) Fixed $x$.** As a function of $y$ the temperature is $0$ at $y = 0$ and $y = 1$, is symmetric about $y = 1/2$, and peaks there. The amplitude of the peak grows with $x$, from nearly $0$ at $x = 0$ to $2$ at $x = 1$, and the curves look increasingly like a single arch of a sine wave.
