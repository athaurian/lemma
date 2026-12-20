---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 76
question_label: "4.4 Exercise 76"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a nice formula for $\int_0^b [x]\,dx$, $b > 0$.

## Hint

Write $n = [b]$ and $b = n + r$ with $0 \le r < 1$. On each $[k, k+1)$ the integrand is $k$.

## Solution

Let $n = [b]$ and $r = b - n$, so $0 \le r < 1$. On $[k, k+1)$ we have $[x] = k$, hence
$$\int_0^b [x]\,dx = \sum_{k=0}^{n-1} k\cdot 1 + \int_n^{n+r} n\,dx = \frac{n(n-1)}{2} + nr.$$
So, with $n = [b]$,
$$\boxed{\int_0^b [x]\,dx = \frac{n(n-1)}{2} + n(b - n)}.$$
For example, with $b = 2.5$ ($n = 2$, $r = 0.5$) the value is $1 + 1 = 2$, which matches $\int_0^{2.5}[x]dx = 0\cdot 1 + 1\cdot 1 + 2\cdot 0.5$.
