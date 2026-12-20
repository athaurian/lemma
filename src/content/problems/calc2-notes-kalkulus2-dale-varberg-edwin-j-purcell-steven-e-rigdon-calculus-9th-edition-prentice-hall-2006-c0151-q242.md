---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q242
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q242.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Let $f''(x) = x^4 - 5x^3 + 4x^2 + 4$ on $I = [-2, 3]$. Where on $I$ is $f$ concave down?

## Hint

$f$ is concave down where $f''(x) < 0$; locate the zeros of the quartic numerically and check signs.

## Solution

We need the sign of

$$f''(x) = x^4 - 5x^3 + 4x^2 + 4 = x^2(x - 1)(x - 4) + 4.$$

Numerically the real zeros are $x \approx 1.633$ and $x \approx 3.910$ (the other two roots are nonreal). Only the first lies in $I$.

Check signs on $I$: $f''(-2) = 76 > 0$, $f''(0) = 4 > 0$, $f''(1) = 4 > 0$, $f''(2) = -4 < 0$, $f''(3) = -14 < 0$.

So on $I$ the second derivative is negative after the first zero:

$$\boxed{f \text{ is concave down on } [1.633,\, 3] \text{ approximately}}$$

and concave up on $[-2, 1.633]$.

