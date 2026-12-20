---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q389
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 23
question_label: '23'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q389.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$f(x) = |\sin x|$$

## Hint

On one period the graph is an arch of $y = \sin x$; absolute values reflect the negative arches upward. Analyze $f$ on $[0,\pi]$ and use periodicity.

## Solution

The domain is $(-\infty,\infty)$. Since $|\sin(x+\pi)| = |\sin x|$, $f$ is periodic with period $\pi$, and $f$ is even. Its range is $[0,1]$, with zeros at $x = k\pi$ and maxima $f = 1$ at $x = \tfrac{\pi}{2} + k\pi$.

On $(0,\pi)$, $f(x) = \sin x$:
$$f'(x) = \cos x, \qquad f''(x) = -\sin x < 0.$$
So $f$ increases on $(0,\tfrac{\pi}{2})$, decreases on $(\tfrac{\pi}{2},\pi)$, and is concave down throughout $(0,\pi)$. At the zeros $x = k\pi$ the graph has corner points where $f$ is continuous but not differentiable (the one-sided slopes are $\pm 1$).

Sketch: a row of arch-shaped humps of height 1, each concave down, touching the $x$-axis at the multiples of $\pi$ with corners.

$$\boxed{\text{period } \pi, \text{ range } [0,1], \text{ maxima } \left(\tfrac{\pi}{2}+k\pi, 1\right), \text{ corners at } x = k\pi}$$
