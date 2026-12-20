---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1049
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1049.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

49. The region bounded by $y = \cosh x$, $y = 0$, $x = 0$, and $x = 1$ is revolved about the $x$-axis. Find the volume of the resulting solid. Hint: $\cosh^2 x = (1 + \cosh 2x)/2$.

## Hint

Disks: $V = \pi\int_0^1 \cosh^2 x\,dx$, then use the given identity.

## Solution

$$V = \pi\int_0^1 \cosh^2 x\,dx = \pi\int_0^1 \frac{1 + \cosh 2x}{2}\,dx = \pi\left[\frac{x}{2} + \frac{\sinh 2x}{4}\right]_0^1 = \frac{\pi(2 + \sinh 2)}{4}.$$
