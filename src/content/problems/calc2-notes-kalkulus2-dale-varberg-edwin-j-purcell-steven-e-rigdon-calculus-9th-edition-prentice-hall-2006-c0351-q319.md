---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q319
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q319.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

19. Consider the differential equation $y' = f(x)$, $y(x_0) = 0$ of Problem 18. For this problem, let $f(x) = \sin x^2$, $x_0 = 0$, and $h = 0.1$.

(a) Integrate both sides of the equation from $x_0$ to $x_1 = x_0+h$. To approximate the integral, use a Riemann sum with a single interval, evaluating the integrand at the left end point.

(b) Integrate both sides from $x_0$ to $x_2 = x_0+2h$. Again, to approximate the integral use a left end point Riemann sum, but with two intervals.

(c) Continue the process described in parts (a) and (b) until $x_n = 1$. Use a left end point Riemann sum with ten intervals to approximate the integral.

(d) Describe how this method is related to Euler's Method.

## Hint

Each part is just $y_{n+1} = y_n + h\,f(x_n)$: the left end point sum for the integral is the Euler step for $y' = f(x)$.

## Solution

(a) Integrating from $x_0 = 0$ to $x_1 = 0.1$,
$$y(0.1)-y(0) = \int_0^{0.1}\sin x^2\,dx \approx h\,f(0) = 0.1\sin 0 = 0,$$
so $y(0.1) \approx 0$.

(b) From $x_0 = 0$ to $x_2 = 0.2$, with two intervals,
$$y(0.2) \approx h\left[f(0)+f(0.1)\right] = 0.1\left[0+\sin(0.01)\right] = \frac{\sin 0.01}{10} \approx 0.0010.$$

(c) Continuing up to $x_{10} = 1$ with ten intervals,
$$y(1) \approx 0.1\sum_{k=0}^{9}\sin\left((0.1k)^2\right) \approx 0.2691.$$

(d) This is exactly Euler's Method for $y' = f(x)$: each step adds $h\,f(x_k)$ to the previous value, which is the left end point rectangle rule for the next increment of the integral.
