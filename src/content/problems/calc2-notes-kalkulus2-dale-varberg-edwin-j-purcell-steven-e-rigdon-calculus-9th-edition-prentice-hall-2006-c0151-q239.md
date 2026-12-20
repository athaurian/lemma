---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q239
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Use a graphing calculator or a computer to do this problem.

Let $f(x) = \sin x + \cos(x/2)$ on the interval $I = (-2, 7)$.

(a) Draw the graph of $f$ on $I$.

(b) Use this graph to estimate where $f'(x) < 0$ on $I$.

(c) Use this graph to estimate where $f''(x) < 0$ on $I$.

(d) Plot the graph of $f'$ to confirm your answer to part (b).

(e) Plot the graph of $f''$ to confirm your answer to part (c).

## Hint

The curve is falling exactly on the stretches where its tangent slopes downward, and bends downward where $f'' < 0$. Numerical root-finding gives the turning points.

## Solution

Here $f'(x) = \cos x - \tfrac{1}{2}\sin(x/2)$ and $f''(x) = -\sin x - \tfrac{1}{4}\cos(x/2)$.

**(a)** On $(-2, 7)$ the graph of $f$ starts near $f(-2) = -0.909 + 0.540 \approx -0.369$, rises to a crest, falls to a trough, then rises again. Numerically, $f$ has a local maximum at $x \approx 1.27$ with $f \approx 1.19$ and a local minimum at $x \approx 5.01$ with $f \approx -1.09$.

**(b)** The turning points of $f$ are the zeros of $f'$, at $x \approx 1.27$ and $x \approx 5.01$. Since $f'(0) = 1 > 0$, the graph falls between them:

$$f'(x) < 0 \text{ approximately on } (1.27,\, 5.01).$$

**(c)** The zeros of $f''$ on $I$ are at $x \approx -0.25$, $x = \pi \approx 3.14$, and $x \approx 6.53$. Checking the sign of $f''$ between them gives

$$f''(x) < 0 \text{ approximately on } (-0.25,\, 3.14) \cup (6.53,\, 7).$$

**(d)** The plot of $f'$ is below the $x$-axis exactly on $(1.27, 5.01)$, confirming part (b): it crosses zero at those two points and is positive elsewhere on $I$.

**(e)** The plot of $f''$ is below the $x$-axis exactly on $(-0.25, 3.14) \cup (6.53, 7)$, confirming part (c).
