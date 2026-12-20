---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q396"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 6
question_label: "10.4 Exercise 6"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q396.py"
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

6. $x = t - 3$, $y = \sqrt{2t}$; $0 \le t \le 8$

## Hint

Solve $x = t - 3$ for $t$ and substitute into $y$. Keep in mind that $\sqrt{2t}$ is nonnegative.

## Solution

(a) The graph is the arc of the parabola $y = \sqrt{2x + 6}$ from $(-3, 0)$ at $t = 0$ to $(5, 4)$ at $t = 8$.

(b) Not closed: the endpoints $(-3, 0)$ and $(5, 4)$ differ. Simple: $t = y^2/2$ is recovered uniquely from $y \ge 0$.

(c) From $x = t - 3$ we get $t = x + 3$, hence
$$y = \sqrt{2t} = \sqrt{2x + 6},$$
with $-3 \le x \le 5$ and $y \ge 0$. Equivalently $x = \frac{y^2}{2} - 3$.
