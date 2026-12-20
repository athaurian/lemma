---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q410"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 20
question_label: "10.4 Exercise 20"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q410.py"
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

20. $x = \sin\theta$, $y = 2\cos^2 2\theta$; $-\infty < \theta < \infty$

## Hint

Write $\cos 2\theta = 1 - 2\sin^2\theta = 1 - 2x^2$ and square. The motion is periodic.

## Solution

(a) Since $\cos 2\theta = 1 - 2x^2$,
$$y = 2(1 - 2x^2)^2,$$
so the curve is the arc of this quartic over $-1 \le x \le 1$. It equals $2$ at $x = 0$ and $x = \pm 1$, and dips to $0$ at $x = \pm 1/\sqrt{2}$, and it is traced repeatedly.

(b) Closed: the motion is periodic with period $2\pi$, so the path closes on itself. Not simple: $\theta$ and $\pi - \theta$ give the same point.

(c) $y = 2(1 - 2x^2)^2$ with $-1 \le x \le 1$.
