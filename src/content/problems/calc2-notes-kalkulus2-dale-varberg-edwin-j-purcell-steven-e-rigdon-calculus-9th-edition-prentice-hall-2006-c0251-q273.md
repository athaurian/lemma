---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q273"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 30
question_label: "Sample Test 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q273.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate each of the following limits by recognizing it as a definite integral.

(a) $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\sqrt{\frac{4i}{n}}\cdot\frac{4}{n}$

(b) $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\left(1 + \frac{2i}{n}\right)^2\frac{2}{n}$

## Hint

Identify $Delta x$ and the sample points $x_i$ in each sum.

## Solution

**(a)** With $\Delta x = \frac4n$ and $x_i = \frac{4i}{n}$, the sum is a right Riemann sum for $\sqrt{x}$ on $[0,4]$:
$$\lim_{n\to\infty}\sum_{i=1}^{n}\sqrt{x_i}\,\Delta x = \int_0^4 \sqrt{x}\,dx = \left[\frac23 x^{3/2}\right]_0^4 = \boxed{\frac{16}{3}}.$$

**(b)** With $\Delta x = \frac2n$ and $x_i = \frac{2i}{n}$, the sum is a right Riemann sum for $(1+x)^2$ on $[0,2]$:
$$\int_0^2 (1 + x)^2\,dx = \left[\frac{(1+x)^3}{3}\right]_0^2 = \boxed{\frac{26}{3}}.$$
