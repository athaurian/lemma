---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q213
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 19
question_label: '19'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q213.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Determine where the graph of the given function is increasing, decreasing, concave up, and concave down. Then sketch the graph.

$$f(x) = x^3 - 12x + 1$$

## Hint

Find $f'$ and $f''$, factor both, and record the sign of each on the intervals cut out by their zeros.

## Solution

$$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2), \qquad f''(x) = 6x.$$

**Increasing/decreasing.** $f'(x) > 0$ for $|x| > 2$ and $f'(x) < 0$ for $|x| < 2$:
- Increasing on $(-\infty, -2)$ and on $(2, \infty)$.
- Decreasing on $(-2, 2)$.

So $f(-2) = -8 + 24 + 1 = 17$ is a local maximum and $f(2) = 8 - 24 + 1 = -15$ is a local minimum.

**Concavity.** $f''(x) = 6x$:
- Concave down on $(-\infty, 0)$.
- Concave up on $(0, \infty)$.

The inflection point is $(0, 1)$.

**Sketch.** The graph rises from the lower left to the local maximum $(-2, 17)$, falls through the inflection point $(0, 1)$ to the local minimum $(2, -15)$, then rises. It is shaped like a cubic with a hump on the left and a trough on the right.
