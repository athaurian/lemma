---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q401"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 11
question_label: "10.4 Exercise 11"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q401.py"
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

11. $x = 2\sqrt{t - 2}$, $y = 3\sqrt{4 - t}$; $2 \le t \le 4$

## Hint

Square both equations and add. Both square roots force $x \ge 0$ and $y \ge 0$.

## Solution

(a) The graph is the quarter of the ellipse $\frac{x^2}{8} + \frac{y^2}{18} = 1$ in the first quadrant, from $(0, 3\sqrt{2})$ at $t = 2$ to $(2\sqrt{2}, 0)$ at $t = 4$.

(b) Not closed: the endpoints differ. Simple: $t = x^2/4 + 2$ is recovered uniquely from $x$.

(c) Squaring gives $\frac{x^2}{4} = t - 2$ and $\frac{y^2}{9} = 4 - t$. Adding,
$$\frac{x^2}{4} + \frac{y^2}{9} = 2, \qquad\text{that is}\qquad \frac{x^2}{8} + \frac{y^2}{18} = 1,$$
with $x \ge 0$ and $y \ge 0$.
