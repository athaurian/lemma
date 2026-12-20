---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q258
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q258.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Identify the critical points. Then use (a) the First Derivative Test and (if possible) (b) the Second Derivative Test to decide which of the critical points give a local maximum and which give a local minimum.

$$f(x) = \frac{x}{x^2 + 4}$$

## Hint

After the quotient rule, $f'(x) = \frac{4 - x^2}{(x^2 + 4)^2}$; the critical points are $x = \pm 2$.

## Solution

$$f'(x) = \frac{(x^2 + 4) - x\cdot 2x}{(x^2 + 4)^2} = \frac{4 - x^2}{(x^2 + 4)^2}, \qquad f''(x) = \frac{2x(x^2 - 12)}{(x^2 + 4)^3}.$$

Critical points: $x = -2$ and $x = 2$.

**(a) First Derivative Test.** The denominator is positive, so $f'$ has the sign of $4 - x^2$: negative on $(-\infty, -2) \cup (2, \infty)$, positive on $(-2, 2)$. So $x = -2$ is a local minimum and $x = 2$ is a local maximum.

**(b) Second Derivative Test.** $f''(-2) = \frac{-4\cdot(-8)}{8^3} > 0$ (local minimum); $f''(2) = \frac{4\cdot(-8)}{8^3} < 0$ (local maximum).

Values: $f(-2) = -\tfrac{1}{4}$ (local minimum), $f(2) = \tfrac{1}{4}$ (local maximum).
