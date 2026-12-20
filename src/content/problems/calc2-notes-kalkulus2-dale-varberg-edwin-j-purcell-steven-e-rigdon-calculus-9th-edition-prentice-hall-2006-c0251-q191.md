---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q191"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 25
question_label: "4.6 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q191.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Without doing any calculations, rank from smallest to largest the approximations of $\displaystyle\int_0^1 \sqrt{x^2+1}\,dx$ for the following methods: left Riemann sum, right Riemann sum, midpoint Riemann sum, Trapezoidal Rule.

## Hint

$\sqrt{x^2+1}$ is increasing and concave up on $[0,1]$. For an increasing function the left sum is below and the right sum above the integral. For a concave-up function the midpoint rectangle is below and the trapezoid above.

## Solution

Here $f(x) = \sqrt{x^2+1}$ is increasing ($f'(x) = \frac{x}{\sqrt{x^2+1}} > 0$ for $x > 0$) and concave up ($f''(x) = \frac{1}{(x^2+1)^{3/2}} > 0$).

- Increasing: the left rectangles lie under the graph, the right rectangles above it, so $L < \int_0^1 f < R$. Since $T = \frac{L+R}{2}$, also $L < T < R$.
- Concave up: the chord lies above the graph (so $T > \int_0^1 f$) and the tangent at the midpoint lies below it (so $M < \int_0^1 f$). Also $L < M$ because $f$ is increasing.

Putting these together:
$$\boxed{\text{left} < \text{midpoint} < \text{Trapezoidal} < \text{right}}.$$
