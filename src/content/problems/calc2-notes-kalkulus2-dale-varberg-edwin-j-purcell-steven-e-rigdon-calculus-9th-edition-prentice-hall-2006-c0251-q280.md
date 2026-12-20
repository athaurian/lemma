---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q280"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 37
question_label: "Sample Test 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 273)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Without doing any calculations, rank from smallest to largest the approximations of $\displaystyle\int_1^6 \frac1x\,dx$ for the following methods: left Riemann sum, midpoint Riemann sum, Trapezoidal rule.

## Hint

On $[1,6]$, $1/x$ is decreasing and concave up. Compare each method with the true area.

## Solution

On $[1,6]$, $f(x) = \frac1x$ is positive, decreasing and concave up.

- The left sum uses the largest value of $f$ in each subinterval, so it overestimates the area.
- For a convex function, each midpoint rectangle lies below the graph, so the midpoint sum underestimates.
- Each trapezoid chord lies above a convex graph, so the Trapezoidal rule overestimates.

Hence the ranking is
$$\boxed{\text{midpoint Riemann sum} < \text{Trapezoidal rule} < \text{left Riemann sum}}.$$
(The right sum, not listed, would be the smallest of all.)
