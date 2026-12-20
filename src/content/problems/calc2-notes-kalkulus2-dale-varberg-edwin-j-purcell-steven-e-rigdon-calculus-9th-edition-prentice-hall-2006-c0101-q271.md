---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q271
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 71
question_label: '71'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q271.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 116 / book p. 107)"
has_diagram: false
---

## Problem

Draw the graphs of $f(x) = x^3 - 4x^2 + 3$ and its derivative $f'(x)$ on the interval $[-2,5]$ using the same axes.

(a) Where on this interval is $f'(x) < 0$?
(b) Where on this interval is $f(x)$ decreasing as $x$ increases?
(c) Make a conjecture. Experiment with other intervals and other functions to support this conjecture.

## Hint

Compute $f'(x) = 3x^2 - 8x$ and factor it, then compare the sign of $f'$ with the direction of the graph of $f$.

## Solution

$f'(x) = 3x^2 - 8x = x(3x - 8)$, which is zero at $x = 0$ and $x = \dfrac{8}{3}$.

(a) The product $x(3x - 8)$ is negative for $0 < x < \dfrac{8}{3}$. On the interval $[-2,5]$, $f'(x) < 0$ exactly on $\left(0, \dfrac{8}{3}\right)$.

(b) On the same interval, the graph of $f$ falls from its local maximum at $x = 0$ to its local minimum at $x = \dfrac{8}{3}$. So $f$ is decreasing exactly on $\left(0, \dfrac{8}{3}\right)$.

(c) Conjecture: a differentiable function decreases precisely where its derivative is negative, and increases precisely where its derivative is positive. The two graphs support this, since the graph of $f$ goes downhill exactly while the graph of $f'$ lies below the $x$-axis and uphill while $f'$ lies above it. Trying other functions, such as $f(x) = \sin x$ or $f(x) = x^2 - 4x$, gives the same match, which supports the conjecture.
