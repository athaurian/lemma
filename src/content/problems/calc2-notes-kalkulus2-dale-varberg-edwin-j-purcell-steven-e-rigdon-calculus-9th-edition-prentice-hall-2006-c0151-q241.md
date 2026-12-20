---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q241
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q241.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Let $f'(x) = x^3 - 5x^2 + 2$ on $I = [-2, 4]$. Where on $I$ is $f$ increasing?

## Hint

$f$ is increasing where $f'(x) > 0$; find the zeros of the cubic numerically and check signs.

## Solution

We need the sign of

$$f'(x) = x^3 - 5x^2 + 2.$$

Numerically the zeros are $x \approx -0.598$, $x \approx 0.680$, and $x \approx 4.917$ (the last one lies outside $I$).

Check signs inside $I$: $f'(-2) = -26 < 0$, $f'(0) = 2 > 0$, $f'(1) = -2 < 0$, $f'(4) = -14 < 0$.

So on $I$ the derivative is positive only between the first two zeros:

$$\boxed{f \text{ is increasing on } [-0.598,\, 0.680] \text{ approximately}}$$

and decreasing on $[-2, -0.598]$ and $[0.680, 4]$.

