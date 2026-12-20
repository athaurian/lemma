---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q322
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q322.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

For Problems 22-27, use the Improved Euler Method with $h = 0.2$ on the equations in Problems 11-16. Compare your answer with those obtained using Euler's Method.

Equation of Problem 11: $y' = 2y$, $y(0) = 3$, $[0,1]$

## Hint

The Improved Euler step predicts the endpoint slope with one Euler step, $\hat{y}_n = y_n+h f(x_n,y_n)$, then averages the two slopes: $y_{n+1} = y_n+\frac{h}{2}\left[f(x_n,y_n)+f(x_n+h,\hat{y}_n)\right]$ with $h = 0.2$.

## Solution

For this equation the Improved Euler step is
$$\hat{y}_n = 1.4y_n, \qquad y_{n+1} = y_n+0.1\left[2y_n+2(1.4y_n)\right] = 1.48y_n.$$
Starting from $x_0 = 0$, $y_0 = 3$ and iterating over $[0,1]$:

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 3 & 4.44 & 6.5712 & 9.725376 & 14.39355648 & 21.3024635904
\end{array}
$$

Euler's Method gave $y \approx 16.13472$ at $x = 1$ (Problem 11), while the Improved Euler value is $21.3024635904$, closer to the exact solution value $22.16717$.
