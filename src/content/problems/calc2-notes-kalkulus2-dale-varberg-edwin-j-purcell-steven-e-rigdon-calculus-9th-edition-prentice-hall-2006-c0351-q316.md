---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q316
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q316.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 11-16, use Euler's Method with $h = 0.2$ to approximate the solution over the indicated interval.

16. $y' = -2xy$, $y(1) = 2$, $[1,2]$

## Hint

Euler's step is $y_{n+1} = y_n - 0.4x_n y_n = y_n(1-0.4x_n)$ with $x_n = 1+0.2n$.

## Solution

Starting from the given point, apply the Euler step $y_{n+1} = y_n(1-0.4x_n), \qquad x_n = 1+0.2n$ five times, from $x = 1$ to $x = 2$ in steps of $0.2$:

$$
\begin{array}{c|cccccc}
x & 1 & 1.2 & 1.4 & 1.6 & 1.8 & 2.0\\ \hline
y & 2 & 1.2 & 0.624 & 0.27456 & 0.0988416 & 0.027675648
\end{array}
$$

The approximation at the right end point is $y \approx 0.027675648$. The exact solution is $y = 2e^{1-x^2}$, so $y(2) = 2e^{-3} \approx 0.0996$.
