---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q315
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q315.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 11-16, use Euler's Method with $h = 0.2$ to approximate the solution over the indicated interval.

15. $y' = xy$, $y(1) = 1$, $[1,2]$

## Hint

Euler's step is $y_{n+1} = y_n + 0.2x_n y_n = y_n(1+0.2x_n)$ with $x_n = 1+0.2n$.

## Solution

Starting from the given point, apply the Euler step $y_{n+1} = y_n(1+0.2x_n), \qquad x_n = 1+0.2n$ five times, from $x = 1$ to $x = 2$ in steps of $0.2$:

$$
\begin{array}{c|cccccc}
x & 1 & 1.2 & 1.4 & 1.6 & 1.8 & 2.0\\ \hline
y & 1 & 1.2 & 1.488 & 1.90464 & 2.5141248 & 3.4192
\end{array}
$$

The approximation at the right end point is $y \approx 3.4192$. The exact solution is $y = e^{(x^2-1)/2}$, so $y(2) = e^{3/2} \approx 4.48$.
