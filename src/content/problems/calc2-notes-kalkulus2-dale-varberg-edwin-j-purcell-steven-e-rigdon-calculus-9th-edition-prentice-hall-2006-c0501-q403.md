---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q403"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 13
question_label: "10.4 Exercise 13"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q403.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 1-20, a parametric representation of a curve is given.
(a) Graph the curve.
(b) Is the curve closed? Is it simple?
(c) Obtain the Cartesian equation of the curve by eliminating the parameter (see Examples 1-4).

13. $x = 2\sin t$, $y = 3\cos t$; $0 \le t \le 2\pi$

## Hint

Use $\sin^2 t + \cos^2 t = 1$. One full period of the parameter traces the ellipse exactly once.

## Solution

(a) The graph is the full ellipse $\frac{x^2}{4} + \frac{y^2}{9} = 1$, starting at $(0, 3)$ and traced clockwise once as $t$ runs from $0$ to $2\pi$.

(b) Closed: at $t = 0$ and $t = 2\pi$ the point is $(0, 3)$ in both cases. Simple: $(\sin t, \cos t)$ takes each pair of values once on $[0, 2\pi)$, so no point of the ellipse is traced twice.

(c) Since $\sin t = x/2$ and $\cos t = y/3$,
$$\frac{x^2}{4} + \frac{y^2}{9} = 1.$$
