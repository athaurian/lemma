---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q192"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 26
question_label: "4.6 Exercise 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q192.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 270)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Without doing any calculations, rank from smallest to largest the approximations of $\displaystyle\int_1^3 (x^3 + x^2 + x + 1)\,dx$ for the following methods: left Riemann sum, right Riemann sum, Trapezoidal Rule, Parabolic Rule.

## Hint

The integrand is increasing and concave up on $[1,3]$, and the Parabolic Rule is exact for cubics.

## Solution

Let $f(x) = x^3 + x^2 + x + 1$. On $[1,3]$, $f'(x) = 3x^2 + 2x + 1 > 0$ (increasing) and $f''(x) = 6x + 2 > 0$ (concave up).

- Increasing: left sum below the integral, right sum above it, and $T = \frac{L+R}{2}$ in between: $L < T < R$.
- Concave up: the chord lies above the graph, so $T > \int_1^3 f$.
- Parabolic Rule: it is exact for any cubic (Problem 18), so $S = \int_1^3 f$.

Hence
$$\boxed{\text{left} < \text{Parabolic} < \text{Trapezoidal} < \text{right}}.$$
