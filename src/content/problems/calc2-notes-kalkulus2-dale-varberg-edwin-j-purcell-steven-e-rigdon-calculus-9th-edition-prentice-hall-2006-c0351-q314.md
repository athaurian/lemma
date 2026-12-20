---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q314
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q314.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 11-16, use Euler's Method with $h = 0.2$ to approximate the solution over the indicated interval.

14. $y' = x^2$, $y(0) = 0$, $[0,1]$

## Hint

Euler's step is $y_{n+1} = y_n + h x_n^2$ with $x_n = 0.2n$.

## Solution

Starting from the given point, apply the Euler step $y_{n+1} = y_n + 0.2x_n^2, \qquad x_n = 0.2n$ five times, from $x = 0$ to $x = 1$ in steps of $0.2$:

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 0 & 0 & 0.008 & 0.04 & 0.112 & 0.24
\end{array}
$$

The approximation at the right end point is $y \approx 0.24$. The exact solution is $y = \frac{x^3}{3}$, so $y(1) = \frac{1}{3}$.
