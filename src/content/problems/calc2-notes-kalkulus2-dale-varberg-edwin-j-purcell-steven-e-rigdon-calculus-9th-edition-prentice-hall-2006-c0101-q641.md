---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q641
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q641.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 139 / book p. 130)"
has_diagram: false
---

## Problem

Let $f(x) = x[\sin x - \cos(x/2)]$.

(a) Draw the graphs of $f(x)$, $f'(x)$, $f''(x)$, and $f'''(x)$ on $[0, 6]$ using the same axes.
(b) Evaluate $f'''(2.13)$.

## Hint

Differentiate repeatedly with the product rule. For the graphs, use the zeros and signs of each derivative.

## Solution

Differentiating with the product rule:

$$f'(x) = \sin x - \cos(x/2) + x\cos x + \dfrac{x}{2}\sin(x/2)$$

$$f''(x) = 2\cos x + \sin(x/2) - x\sin x + \dfrac{x}{4}\cos(x/2)$$

$$f'''(x) = -3\sin x + \dfrac{3}{4}\cos(x/2) - x\cos x - \dfrac{x}{8}\sin(x/2)$$

(b) At $x = 2.13$:

$$f'''(2.13) \approx -1.283$$

(a) The graph of $f$ oscillates with an amplitude that grows with $x$. On $[0, 6]$ it crosses zero at $x = 0$, $x = \pi/3 \approx 1.05$, $x = \pi \approx 3.14$ and $x = 5\pi/3 \approx 5.24$. The turning points of $f$ (zeros of $f'$) are at $x \approx 0.49$, $2.22$ and $4.38$, the inflection points of $f$ (zeros of $f''$) at $x \approx 1.35$ and $3.45$, and the zeros of $f'''$ at $x \approx 0.19$, $2.47$ and $5.08$. Near the origin $f(0) = 0$, $f'(0) = -1$, $f''(0) = 2$ and $f'''(0) = 3/4$, so $f$ starts downward with upward curvature. Each successive derivative oscillates faster than the one before, and $f'''$ has the largest swings, with $f'''(6) \approx -5.77$.
