---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q404"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 14
question_label: "10.4 Exercise 14"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q404.py"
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

14. $x = 3\sin r$, $y = -2\cos r$; $0 \le r \le 2\pi$

## Hint

Use $\sin^2 r + \cos^2 r = 1$. One full period of $r$ traces the ellipse exactly once.

## Solution

(a) The graph is the full ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$, starting at $(0, -2)$ and traced once as $r$ runs from $0$ to $2\pi$.

(b) Closed: at $r = 0$ and $r = 2\pi$ the point is $(0, -2)$ in both cases. Simple: $(\sin r, \cos r)$ takes each pair of values once on $[0, 2\pi)$.

(c) Since $\sin r = x/3$ and $\cos r = -y/2$,
$$\frac{x^2}{9} + \frac{y^2}{4} = 1.$$
