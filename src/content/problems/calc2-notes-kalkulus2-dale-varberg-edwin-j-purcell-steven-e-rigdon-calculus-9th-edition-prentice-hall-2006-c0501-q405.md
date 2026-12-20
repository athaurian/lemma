---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q405"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 15
question_label: "10.4 Exercise 15"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q405.py"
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

15. $x = -2\sin r$, $y = -3\cos r$; $0 \le r \le 4\pi$

## Hint

Eliminate $r$ with $\sin^2 r + \cos^2 r = 1$. Compare the point at $r$ with the point at $r + 2\pi$ to see whether the curve is simple.

## Solution

(a) The graph is the full ellipse $\frac{x^2}{4} + \frac{y^2}{9} = 1$. Because $0 \le r \le 4\pi$ covers two periods, the ellipse is traced twice.

(b) The curve is closed because the endpoints, at $r = 0$ and $r = 4\pi$, are both $(0, -3)$. It is not simple because the point at $r$ and the point at $r + 2\pi$ coincide, so every point is traced twice.

(c) Since $\sin r = -x/2$ and $\cos r = -y/3$,
$$\frac{x^2}{4} + \frac{y^2}{9} = 1.$$
