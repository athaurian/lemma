---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q299"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 19
question_label: "5.1 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q299.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-28, sketch the region bounded by the graphs of the given equations, show a typical slice, approximate its area, set up an integral, and calculate the area of the region. Make an estimate of the area to confirm your answer.

$y = (x-3)(x-1)$, $y = x$.

## Hint

Expand $(x-3)(x-1)$ and solve $x^2-4x+3 = x$ to find the intersections. The enclosed area of two crossing graphs is $\frac{(\beta-\alpha)^3}{6}$ when the quadratic opens upward.

## Solution

The curves meet where $x^2-4x+3 = x$, that is $x^2-5x+3 = 0$, with roots $\alpha = \frac{5-\sqrt{13}}{2}$ and $\beta = \frac{5+\sqrt{13}}{2}$. Since the parabola opens upward and the line lies above it between the roots,
$$A = \int_{\alpha}^{\beta}\left[x-(x^2-4x+3)\right]dx = \int_{\alpha}^{\beta}\left[-(x-\alpha)(x-\beta)\right]dx = \frac{(\beta-\alpha)^3}{6} = \boxed{\frac{13\sqrt{13}}{6}}\approx 7.81.$$
Estimate: the region is about $3.6$ wide and a few units tall, and $7.8$ is plausible.
