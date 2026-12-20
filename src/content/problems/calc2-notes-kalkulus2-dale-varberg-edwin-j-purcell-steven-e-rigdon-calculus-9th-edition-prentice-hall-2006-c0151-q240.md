---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q240
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 46
question_label: '46'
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

Repeat Problem 45 for $f(x) = x\cos^2(x/3)$ on $(0, 10)$.

## Hint

Differentiate carefully: $f'(x) = \cos^2(x/3) - \tfrac{x}{3}\sin(2x/3)$ and $f''(x) = -\tfrac{2}{3}\sin(2x/3) - \tfrac{2x}{9}\cos(2x/3)$.

## Solution

Here

$$f'(x) = \cos^2\tfrac{x}{3} - \frac{x}{3}\sin\tfrac{2x}{3}, \qquad f''(x) = -\frac{2}{3}\sin\tfrac{2x}{3} - \frac{2x}{9}\cos\tfrac{2x}{3}.$$

**(a)** On $(0, 10)$ the graph starts at the origin ($f(0) = 0$), rises to a local maximum, dips to a local minimum, rises to a second, higher maximum, and then falls again. Numerically the maxima and minima occur near $x \approx 1.96$ (max, $f \approx 1.91$), $x \approx 4.71$ (min, $f \approx 0.41$), $x \approx 9.88$ (max, $f \approx 6.19$).

**(b)** The zeros of $f'$ are at $x \approx 1.96$, $x = \tfrac{3\pi}{2} \approx 4.71$, and $x \approx 9.88$. Since $f' > 0$ near $0$:

$$f'(x) < 0 \text{ approximately on } (1.96,\, 4.71) \cup (9.88,\, 10).$$

**(c)** The zeros of $f''$ on $(0, 10)$ are at $x \approx 3.43$ and $x \approx 7.63$. Checking signs:

$$f''(x) < 0 \text{ approximately on } (0,\, 3.43) \cup (7.63,\, 10).$$

**(d)** The plot of $f'$ confirms part (b): it is negative exactly on the two intervals above.

**(e)** The plot of $f''$ confirms part (c): it is negative exactly on $(0, 3.43) \cup (7.63, 10)$.
