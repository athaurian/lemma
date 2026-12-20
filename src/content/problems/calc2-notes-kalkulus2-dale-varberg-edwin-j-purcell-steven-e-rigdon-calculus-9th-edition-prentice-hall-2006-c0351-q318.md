---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q318
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

18. Suppose that the function $f(x,y)$ depends only on $x$. The differential equation $y' = f(x,y)$ can then be written as
$$y' = f(x), \qquad y(x_0) = 0.$$
Explain how to apply Euler's Method to this differential equation if $y_0 = 0$.

## Hint

In the Euler step $y_{n+1} = y_n + h f(x_n,y_n)$ the right-hand side only needs $x_n$, not $y_n$, when $f$ depends only on $x$.

## Solution

Euler's Method uses the recursion
$$x_n = x_0 + nh, \qquad y_{n+1} = y_n + h\,f(x_n).$$
When $f$ depends only on $x$, the slope at step $n$ is known from $x_n$ alone, so no difficulty is created by $y_0 = 0$: the first step is $y_1 = y_0 + h f(x_0) = h f(x_0)$, and then
$$y_{n+1} = y_n + h\,f(x_0 + nh).$$
Unrolling the recursion,
$$y_n = h\sum_{k=0}^{n-1} f(x_0 + kh),$$
so Euler's approximation is exactly the left end point Riemann sum for $\int_{x_0}^{x_n} f(x)\,dx$. The initial value $y_0 = 0$ only fixes the starting height of that cumulative sum.
