---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q186"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 20
question_label: "4.6 Exercise 20"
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

If a function $f$ is increasing on $[a,b]$, will the right Riemann sum be larger or smaller than $\int_a^b f(x)\,dx$?

(Justify two ways, as in Problem 19.)

## Hint

On each subinterval the right endpoint is the highest point of an increasing function.

## Solution

The right Riemann sum is $\boxed{\text{larger}}$ than the integral.

(1) Graph: on each subinterval $[x_{i-1}, x_i]$ the rectangle of height $f(x_i)$ extends above the graph because $f$ is increasing. So the sum of the rectangles exceeds the area under the curve.

(2) Error formula: $\int_a^b f - R \approx -\frac{(b-a)h}{2}f'(\xi) < 0$ since $f' > 0$. Hence $R > \int_a^b f$.
