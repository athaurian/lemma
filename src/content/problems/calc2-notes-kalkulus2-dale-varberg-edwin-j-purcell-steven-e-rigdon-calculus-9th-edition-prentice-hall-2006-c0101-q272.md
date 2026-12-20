---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q272
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 72
question_label: '72'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q272.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 116 / book p. 107)"
has_diagram: false
---

## Problem

Draw the graphs of $f(x) = \cos x - \sin(x/2)$ and its derivative $f'(x)$ on the interval $[0,9]$ using the same axes.

(a) Where on this interval is $f'(x) > 0$?
(b) Where on this interval is $f(x)$ increasing as $x$ increases?
(c) Make a conjecture. Experiment with other intervals and other functions to support this conjecture.

## Hint

Compute $f'(x) = -\sin x - \dfrac{1}{2}\cos(x/2)$ and locate its zeros numerically, then compare the sign of $f'$ with the direction of the graph of $f$.

## Solution

$f'(x) = -\sin x - \dfrac{1}{2}\cos\dfrac{x}{2}$.

(a) On $[0,9]$ the derivative has exactly two zeros, at $x = \pi \approx 3.14$ and at $x \approx 6.79$. Testing signs, $f'(x) < 0$ on $[0,\pi)$, $f'(x) > 0$ on $(\pi, 6.79)$, and $f'(x) < 0$ on $(6.79, 9]$. Hence $f'(x) > 0$ on $(\pi, 6.79)$, approximately on $(3.14, 6.79)$.

(b) The graph of $f$ rises exactly on the same interval $(\pi, 6.79)$ and falls on the two outer pieces.

(c) Conjecture: a differentiable function increases precisely where its derivative is positive and decreases precisely where its derivative is negative. Here the graph of $f$ climbs while $f'$ is above the $x$-axis and drops while $f'$ is below it. Experimenting with other functions, such as $f(x) = x^2 - 4x$ or $f(x) = \sin x$, gives the same match.
