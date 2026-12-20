---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q202
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q202.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$f(x) = \frac{x - 1}{x^2}$$

## Hint

Use the quotient rule, then analyze the sign of the numerator on each side of the singularity at $x = 0$.

## Solution

By the quotient rule,

$$f'(x) = \frac{x^2 - (x - 1)\,2x}{x^4} = \frac{-x^2 + 2x}{x^4} = \frac{2 - x}{x^3}.$$

The domain is $x \neq 0$, and $f' = 0$ at $x = 2$.

- On $(-\infty, 0)$: $2 - x > 0$ and $x^3 < 0$, so $f' < 0$ and $f$ is decreasing.
- On $(0, 2)$: $2 - x > 0$ and $x^3 > 0$, so $f' > 0$ and $f$ is increasing.
- On $(2, \infty)$: $2 - x < 0$ and $x^3 > 0$, so $f' < 0$ and $f$ is decreasing.

So $f$ increases on $(0, 2]$ and decreases on $(-\infty, 0)$ and on $[2, \infty)$.
