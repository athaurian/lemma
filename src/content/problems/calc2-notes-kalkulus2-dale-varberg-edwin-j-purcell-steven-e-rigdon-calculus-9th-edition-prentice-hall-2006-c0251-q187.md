---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q187"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 21
question_label: "4.6 Exercise 21"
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

If a function $f$ is concave down on $[a,b]$, will the midpoint Riemann sum be larger or smaller than $\int_a^b f(x)\,dx$?

(Justify two ways, as in Problem 19.)

## Hint

For concave down, the tangent at the midpoint lies above the graph.

## Solution

The midpoint Riemann sum is $\boxed{\text{larger}}$ than the integral.

(1) Graph: for a concave-down function the tangent line at the midpoint of each subinterval lies above the graph, so the tangent rectangle with height $f(\text{midpoint})$ exceeds the area under the curve on that subinterval.

(2) Error formula: the midpoint error is $\int_a^b f - M \approx \frac{(b-a)h^2}{24}f''(\xi) < 0$ since $f'' < 0$. Hence $M > \int_a^b f$.
