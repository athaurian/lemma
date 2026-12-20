---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q311
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q311.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 11-16, use Euler's Method with $h = 0.2$ to approximate the solution over the indicated interval.

11. $y' = 2y$, $y(0) = 3$, $[0,1]$

## Hint

Euler's step is $y_{n+1} = y_n + h f(x_n,y_n)$. Here $y_{n+1} = y_n + 0.2(2y_n) = 1.4y_n$.

## Solution

Starting from the given point, apply the Euler step $y_{n+1} = y_n + 0.2(2y_n) = 1.4y_n$ five times, from $x = 0$ to $x = 1$ in steps of $0.2$:

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 3 & 4.2 & 5.88 & 8.232 & 11.5248 & 16.13472
\end{array}
$$

The approximation at the right end point is $y \approx 16.13472$. The exact solution is $y = 3e^{2x}$, so $y(1) = 3e^2 \approx 22.17$ and the Euler value is well below it.
