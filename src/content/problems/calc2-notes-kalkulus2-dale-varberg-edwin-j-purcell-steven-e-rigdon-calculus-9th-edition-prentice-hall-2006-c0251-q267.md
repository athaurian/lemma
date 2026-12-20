---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q267"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 24
question_label: "Sample Test 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q267.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate each integral.

(a) $\displaystyle\int_0^4 |x - 1|\,dx$

(b) $\displaystyle\int_0^4 [x]\,dx$

(c) $\displaystyle\int_0^4 (x - [x])\,dx$

## Hint

Split the interval at the integers, where the integrand changes formula. Here $[x]$ is the greatest integer in $x$.

## Solution

**(a)** $|x - 1| = 1 - x$ on $[0,1]$ and $x - 1$ on $[1,4]$:
$$\int_0^1 (1 - x)\,dx + \int_1^4 (x - 1)\,dx = \frac12 + \frac92 = 5.$$
Geometrically, two triangles of areas $\frac12$ and $\frac92$.

**(b)** On $[k, k+1)$, $[x] = k$ for $k = 0,1,2,3$:
$$\int_0^4 [x]\,dx = 0 + 1 + 2 + 3 = 6.$$

**(c)** On $[k, k+1)$, $x - [x] = x - k$, whose integral over the unit interval is always $\frac12$:
$$\int_0^4 (x - [x])\,dx = 4\cdot\frac12 = 2.$$

The values are $\boxed{5}$, $\boxed{6}$ and $\boxed{2}$.
