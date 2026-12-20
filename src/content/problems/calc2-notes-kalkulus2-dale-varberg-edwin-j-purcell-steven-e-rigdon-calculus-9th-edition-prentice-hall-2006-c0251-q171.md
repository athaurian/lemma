---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q171"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 5
question_label: "4.6 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q171.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) Trapezoidal Rule, (4) Parabolic Rule with $n = 8$ to approximate the definite integral. Then use the Second Fundamental Theorem of Calculus to find the exact value of each integral.

$$\int_0^1 x(x^2+1)^5\,dx$$

## Hint

Substitute $u = x^2 + 1$ for the exact value. With $n = 8$ on $[0,1]$ the step is $h = 1/8$.

## Solution

Exact value, by the Second Fundamental Theorem of Calculus:
$$\int_0^1 x(x^2+1)^5\,dx = \left[\frac{(x^2+1)^6}{12}\right]_0^1 = \frac{2^6 - 1}{12} = \frac{21}{4} = 5.25.$$

With $n = 8$ the approximations are

| Method | Approximation |
| --- | --- |
| Left Riemann sum | $3.496612$ |
| Right Riemann sum | $7.496612$ |
| Trapezoidal Rule | $5.496612$ |
| Parabolic Rule | $5.258039$ |

The integrand increases steeply, so the left sum is far below and the right sum far above the exact value. The Parabolic value is closest.
