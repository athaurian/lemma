---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q323
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q323.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

For Problems 22-27, use the Improved Euler Method with $h = 0.2$ on the equations in Problems 11-16. Compare your answer with those obtained using Euler's Method.

Equation of Problem 12: $y' = -y$, $y(0) = 2$, $[0,1]$

## Hint

The Improved Euler step predicts the endpoint slope with one Euler step, $\hat{y}_n = y_n+h f(x_n,y_n)$, then averages the two slopes: $y_{n+1} = y_n+\frac{h}{2}\left[f(x_n,y_n)+f(x_n+h,\hat{y}_n)\right]$ with $h = 0.2$.

## Solution

For this equation the Improved Euler step is
$$\hat{y}_n = 0.8y_n, \qquad y_{n+1} = y_n+0.1\left[-y_n-(0.8y_n)\right] = 0.82y_n.$$
Starting from $x_0 = 0$, $y_0 = 2$ and iterating over $[0,1]$:

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 2 & 1.64 & 1.3448 & 1.102736 & 0.90424352 & 0.7414796864
\end{array}
$$

Euler's Method gave $y \approx 0.65536$ at $x = 1$ (Problem 12), while the Improved Euler value is $0.7414796864$, closer to the exact solution value $0.73576$.
