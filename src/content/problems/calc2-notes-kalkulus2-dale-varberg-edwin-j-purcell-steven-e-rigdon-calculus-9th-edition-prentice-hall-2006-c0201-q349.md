---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q349"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 31
question_label: "4.2 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q349.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Recall that $[x]$ denotes the greatest integer less than or equal to $x$. Calculate each of the following integrals. You may use geometric reasoning and the fact that $\int_0^b x^2\,dx = b^3/3$. (The latter is shown in Problem 34.)

(a) $$\int_{-3}^{3}[x]\,dx$$

(b) $$\int_{-3}^{3}[x]^2\,dx$$

(c) $$\int_{-3}^{3}(x - [x])\,dx$$

(d) $$\int_{-3}^{3}(x - [x])^2\,dx$$

## Hint

On each unit interval $[k, k+1)$ the function $[x]$ is the constant $k$; add the six intervals.

## Solution

On $[k, k+1)$ we have $[x] = k$ (single endpoints have no effect on the integral), for $k = -3, \ldots, 2$.

**(a)** $\sum_{k=-3}^{2} k = -3-2-1+0+1+2 = \boxed{-3}$.

**(b)** $\sum_{k=-3}^{2} k^2 = 9+4+1+0+1+4 = \boxed{19}$.

**(c)** On each unit interval, $\int_k^{k+1}(x - k)\,dx = \frac12$, so the total is $6\cdot\frac12 = \boxed{3}$.

**(d)** On each unit interval, $\int_k^{k+1}(x-k)^2\,dx = \frac13$, so the total is $6\cdot\frac13 = \boxed{2}$.
