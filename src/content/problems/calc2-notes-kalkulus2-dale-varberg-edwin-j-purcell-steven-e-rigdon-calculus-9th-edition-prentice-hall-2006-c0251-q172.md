---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q172"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 6
question_label: "4.6 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q172.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) Trapezoidal Rule, (4) Parabolic Rule with $n = 8$ to approximate the definite integral. Then use the Second Fundamental Theorem of Calculus to find the exact value of each integral.

$$\int_1^4 (x+1)^{3/2}\,dx$$

## Hint

An antiderivative of $(x+1)^{3/2}$ is $\frac{2}{5}(x+1)^{5/2}$. With $n = 8$ on $[1,4]$ the step is $h = 3/8$.

## Solution

Exact value, by the Second Fundamental Theorem of Calculus:
$$\int_1^4 (x+1)^{3/2}\,dx = \left[\frac{2}{5}(x+1)^{5/2}\right]_1^4 = \frac{2}{5}\left(25\sqrt 5 - 4\sqrt 2\right) \approx 20.0979.$$

With $n = 8$ the approximations are

| Method | Approximation |
| --- | --- |
| Left Riemann sum | $18.546398$ |
| Right Riemann sum | $21.678366$ |
| Trapezoidal Rule | $20.112382$ |
| Parabolic Rule | $20.097949$ |

The integrand increases, so left $<$ exact $<$ right. The Parabolic value agrees with the exact value to five decimals.
