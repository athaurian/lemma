---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q376"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 55
question_label: "10.3 Exercise 55"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Name the conic $y^2 = Lx + Kx^2$ according to the value of $K$ and then show that in every case $|L|$ is the length of the latus rectum of the conic. Assume that $L \neq 0$.

## Hint

Rearrange to $Kx^2 - y^2 + Lx = 0$ and complete the square in $x$. The latus rectum of a standard conic measures $2b^2/a$ for the central conics and $|4p|$ for the parabola.

## Solution

Rewrite the equation as

$$Kx^2 - y^2 + Lx = 0.$$

**Case $K = 0$.** Then $y^2 = Lx$, a parabola with $4p = L$. Its latus rectum, the chord through the focus perpendicular to the axis, has length $|4p| = |L|$.

**Case $K > 0$.** Complete the square:

$$K\left(x + \frac{L}{2K}\right)^2 - y^2 = \frac{L^2}{4K}, \qquad \frac{\left(x + \frac{L}{2K}\right)^2}{\frac{L^2}{4K^2}} - \frac{y^2}{\frac{L^2}{4K}} = 1.$$

This is a hyperbola with $a = \frac{|L|}{2K}$ and $b^2 = \frac{L^2}{4K}$. Its latus rectum measures

$$\frac{2b^2}{a} = \frac{2\cdot\frac{L^2}{4K}}{\frac{|L|}{2K}} = |L|.$$

**Case $K < 0$.** Write $k = -K > 0$. Then

$$kx^2 + y^2 - Lx = 0, \qquad k\left(x - \frac{L}{2k}\right)^2 + y^2 = \frac{L^2}{4k}, \qquad \frac{\left(x - \frac{L}{2k}\right)^2}{\frac{L^2}{4k^2}} + \frac{y^2}{\frac{L^2}{4k}} = 1.$$

This is an ellipse with $a = \frac{|L|}{2k}$ along the $x$-direction and $b^2 = \frac{L^2}{4k}$. Its latus rectum measures

$$\frac{2b^2}{a} = \frac{2\cdot\frac{L^2}{4k}}{\frac{|L|}{2k}} = |L|.$$

In every case the latus rectum has length $|L|$.
