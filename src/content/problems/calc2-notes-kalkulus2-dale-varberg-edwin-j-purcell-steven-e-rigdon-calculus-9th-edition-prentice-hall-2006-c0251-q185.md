---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q185"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 19
question_label: "4.6 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If a function $f$ is increasing on $[a,b]$, will the left Riemann sum be larger or smaller than $\int_a^b f(x)\,dx$?

Justify your answers to Problems 19-22 two ways: (1) using the properties of the graph of the function, and (2) using the error formulas from Theorem A.

## Hint

On each subinterval the left endpoint is the lowest point of an increasing function.

## Solution

The left Riemann sum is $\boxed{\text{smaller}}$ than the integral.

(1) Graph: on each subinterval $[x_{i-1}, x_i]$ the rectangle of height $f(x_{i-1})$ lies under the graph because $f$ is increasing. So the sum of the rectangles is at most the area under the curve.

(2) Error formula: for the left sum, $\int_a^b f - L \approx \frac{(b-a)h}{2}f'(\xi) > 0$ since $f' > 0$. Hence $L < \int_a^b f$.
