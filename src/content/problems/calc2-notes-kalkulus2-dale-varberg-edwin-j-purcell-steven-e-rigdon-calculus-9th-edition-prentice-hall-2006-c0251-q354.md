---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 36
question_label: "5.2 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q354.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An open barrel of radius $r$ and height $h$ is initially full of water. It is tilted and water pours out until the water level coincides with a diameter of the base and just touches the rim of the top. Find the volume of water left in the barrel. See Figure 18.

## Hint

Put the barrel axis on the $z$-axis. The water surface is a plane through a base diameter, say the $y$-axis at $z = 0$, tangent to the top rim at $(r,0,h)$, so its height is $z = \frac{h}{r}x$ and the depth is $\max\left(0,\frac{h}{r}x\right)$.

## Solution

With the barrel upright, the water surface is the plane through the base diameter $x = 0$, $z = 0$ and the top rim point $(r,0,h)$, that is $z = \frac{h}{r}x$. The water fills only the half $x \ge 0$, to depth $\frac{h}{r}x$:
$$V = \frac{h}{r}\int_{x \ge 0}(x)\,dA = \frac{h}{r}\int_{-\pi/2}^{\pi/2}\int_{0}^{r}\rho\cos\phi\cdot\rho\,d\rho\,d\phi = \frac{h}{r}\cdot\frac{2r^3}{3} = \boxed{\frac{2r^2h}{3}}.$$
