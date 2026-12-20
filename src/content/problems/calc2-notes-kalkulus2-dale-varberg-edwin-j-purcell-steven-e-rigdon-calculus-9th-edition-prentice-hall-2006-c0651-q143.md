---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q143"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 143
question_label: "12.8 Exercise 43"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q143.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

43. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=x-x^{3}/9-y^{2}/2$; $-3.8\le x\le 3.8$, $-3.8\le y\le 3.8$; local maximum point near $(2,0)$; also global maximum. Check using calculus.

## Hint

$f_x=1-x^{2}/3$ and $f_y=-y$, so the interior critical points are $(\pm\sqrt3,0)$. Compare their values with the values on the boundary of the square.

## Solution

$f_x=1-\frac{x^{2}}{3}$ and $f_y=-y$, so the interior critical points are $(\pm\sqrt3,0)$.

The second partials are $f_{xx}=-\frac{2x}{3}$, $f_{yy}=-1$ and $f_{xy}=0$, so $D=\frac{2x}{3}$. At $(\sqrt3,0)$ we get $D=\frac{2\sqrt3}{3}>0$ and $f_{xx}<0$, a **local maximum** with
$$f(\sqrt3,0)=\sqrt3-\frac{3\sqrt3}{9}=\frac{2\sqrt3}{3}\approx 1.155.$$
At $(-\sqrt3,0)$ we get $D=-\frac{2\sqrt3}{3}<0$, a saddle point.

On the boundary of the square, $f$ is largest when $y=0$ and $x$ is as small as possible, since $x-\frac{x^{3}}{9}$ is decreasing for $|x|>\sqrt3$. At $(-3.8,0)$,
$$f=3.8-\frac{3.8^{3}}{9}\approx 2.297,$$
which is larger than the interior local maximum. The smallest value is at $(3.8,\pm 3.8)$:
$$f=3.8-\frac{3.8^{3}}{9}-\frac{3.8^{2}}{2}\approx -9.517.$$

So the technology gives a local maximum near $(2,0)$, at $(\sqrt3,0)$ with value $\frac{2\sqrt3}{3}$, but on the closed square the global maximum is at $(-3.8,0)$ with value about $2.297$, and the global minimum is at $(3.8,\pm 3.8)$ with value about $-9.517$.
