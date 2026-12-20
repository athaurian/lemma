---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q399"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 9
question_label: "10.4 Exercise 9"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q399.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 543)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 1-20, a parametric representation of a curve is given.
(a) Graph the curve.
(b) Is the curve closed? Is it simple?
(c) Obtain the Cartesian equation of the curve by eliminating the parameter (see Examples 1-4).

9. $x = t^3 - 4t$, $y = t^2 - 4$; $-3 \le t \le 3$

## Hint

Use $x = t(t^2 - 4) = ty$ to eliminate $t$. Watch for repeated points by solving for equal values of $y$ at opposite $t$.

## Solution

(a) The curve is symmetric about the $y$-axis, because replacing $t$ by $-t$ keeps $y$ and changes the sign of $x$. It starts at $(-15, 5)$ for $t = -3$, passes through $(0, 0)$ at $t = -2$, reaches its lowest point $(0, -4)$ at $t = 0$, returns to $(0, 0)$ at $t = 2$, and ends at $(15, 5)$ for $t = 3$.

(b) The curve is not closed because the endpoints $(-15, 5)$ and $(15, 5)$ are different. It is not simple because the point $(0, 0)$ is traced twice, at $t = -2$ and at $t = 2$.

(c) From $y = t^2 - 4$ we get $t^2 = y + 4$, and
$$x = t^3 - 4t = t(t^2 - 4) = ty,$$
so squaring gives
$$x^2 = t^2y^2 = y^2(y + 4).$$
