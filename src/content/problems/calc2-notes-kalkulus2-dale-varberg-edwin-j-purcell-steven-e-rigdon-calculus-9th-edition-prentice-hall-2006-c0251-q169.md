---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q169"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 3
question_label: "4.6 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q169.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) Trapezoidal Rule, (4) Parabolic Rule with $n = 8$ to approximate the definite integral. Then use the Second Fundamental Theorem of Calculus to find the exact value of each integral.

$$\int_0^2 \sqrt{x}\,dx$$

## Hint

With $n = 8$ the step is $h = 0.25$ and $\sqrt{x}$ increases on $[0,2]$.

## Solution

Exact value, by the Second Fundamental Theorem of Calculus:
$$\int_0^2 \sqrt{x}\,dx = \left[\frac{2}{3}x^{3/2}\right]_0^2 = \frac{4\sqrt 2}{3} \approx 1.8856.$$

With $n = 8$ the approximations are

| Method | Approximation |
| --- | --- |
| Left Riemann sum | $1.684697$ |
| Right Riemann sum | $2.038250$ |
| Trapezoidal Rule | $1.861473$ |
| Parabolic Rule | $1.875471$ |

$\sqrt{x}$ is increasing and concave down, so left $<$ exact $<$ right and the Trapezoidal value is below the exact value.
