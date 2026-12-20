---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q409"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 19
question_label: "10.4 Exercise 19"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q409.py"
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

19. $x = \cos\theta$, $y = -2\sin^2 2\theta$; $-\infty < \theta < \infty$

## Hint

Use $\sin 2\theta = 2\sin\theta\cos\theta$ and then $\sin^2\theta = 1 - x^2$. The motion is periodic, so the same points are visited again and again.

## Solution

(a) Since
$$y = -2(2\sin\theta\cos\theta)^2 = -8\sin^2\theta\cos^2\theta = -8x^2(1 - x^2) = 8x^4 - 8x^2,$$
the curve is the arc of $y = 8x^4 - 8x^2$ over $-1 \le x \le 1$. It has zeros at $x = 0$ and $x = \pm 1$ and dips to $y = -2$ at $x = \pm 1/\sqrt{2}$, a W-shaped arc that is traced over and over.

(b) The curve is closed because the motion is periodic with period $2\pi$, so the path closes on itself (though the given domain is infinite). It is not simple because every point is traced once per period.

(c) $y = 8x^4 - 8x^2 = 8x^2(x^2 - 1)$ with $-1 \le x \le 1$.
