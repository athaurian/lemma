---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q167"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 1
question_label: "4.6 Exercise 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q167.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) Trapezoidal Rule, (4) Parabolic Rule with $n = 8$ to approximate the definite integral. Then use the Second Fundamental Theorem of Calculus to find the exact value of each integral.

$$\int_1^3 \frac{1}{x^2}\,dx$$

## Hint

With $n = 8$ on $[1,3]$ the step is $h = 0.25$. The Trapezoidal Rule is the average of the left and right sums, and the Parabolic Rule weights interior points $4, 2, 4, \dots$

## Solution

Exact value, by the Second Fundamental Theorem of Calculus:
$$\int_1^3 \frac{1}{x^2}\,dx = \left[-\frac{1}{x}\right]_1^3 = \frac{2}{3} \approx 0.6667.$$

With $n = 8$ the approximations are

| Method | Approximation |
| --- | --- |
| Left Riemann sum | $0.787684$ |
| Right Riemann sum | $0.565462$ |
| Trapezoidal Rule | $0.676573$ |
| Parabolic Rule | $0.667098$ |

The function $1/x^2$ is decreasing, so the left sum overestimates and the right sum underestimates. Both the Trapezoidal and Parabolic values lie between them and close to the exact value.
