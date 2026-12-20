---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q459
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q459.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Let $f(x) = (x-1)(x-2)(x-3)$. Prove by using Problem 36 that there is at least one value in the interval $[0,4]$ where $f''(x) = 0$ and two values in the same interval where $f'(x) = 0$.

## Hint

$f$ has three zeros in $[0,4]$, so Problem 36 applies to $f''$; for $f'$, apply Rolle's Theorem on $[1,2]$ and $[2,3]$.

## Solution

The zeros of $f$ are $x = 1, 2, 3$, all in $[0,4]$. By Problem 36 (applied with $g = f$), there is a point in $(0,4)$ where $f''$ vanishes.

For $f'$: on $[1,2]$ and on $[2,3]$, $f$ is continuous and differentiable with equal endpoint values ($f = 0$ at $1, 2, 3$). Rolle's Theorem gives $c_1 \in (1,2)$ and $c_2 \in (2,3)$ with $f'(c_1) = f'(c_2) = 0$ - two distinct values in $[0,4]$.

Explicitly: $f'(x) = 3x^2 - 12x + 11$, whose zeros are $x = 2 \pm \frac{1}{\sqrt3} \approx 1.42, 2.58$, and $f''(x) = 6x - 12$ vanishes at $x = 2$.

$$\boxed{f' = 0 \text{ at } x \approx 1.42, 2.58; \quad f'' = 0 \text{ at } x = 2}$$
