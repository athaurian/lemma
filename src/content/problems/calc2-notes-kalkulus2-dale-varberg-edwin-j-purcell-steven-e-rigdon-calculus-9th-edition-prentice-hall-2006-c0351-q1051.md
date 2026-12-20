---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1051
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1051.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

51. The curve $y = \cosh x$, $0 \le x \le 1$, is revolved about the $x$-axis. Find the area of the resulting surface.

## Hint

$S = 2\pi\int y\sqrt{1 + (y')^2}\,dx$ and $1 + \sinh^2 x = \cosh^2 x$.

## Solution

$$S = 2\pi\int_0^1 \cosh x\sqrt{1 + \sinh^2 x}\,dx = 2\pi\int_0^1 \cosh^2 x\,dx = 2\pi\left[\frac{x}{2} + \frac{\sinh 2x}{4}\right]_0^1 = \frac{\pi(2 + \sinh 2)}{2}.$$
