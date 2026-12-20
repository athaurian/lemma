---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q284
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q284.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

The first derivative $f'$ is given. Find all values of $x$ that make the function $f$ (a) a local minimum and (b) a local maximum.

$$f'(x) = (x - 1)^2(x - 2)^2(x - 3)(x - 4)$$

## Hint

Even factors $(x-1)^2$, $(x-2)^2$ cannot change the sign of $f'$; only $x=3$ and $x=4$ can.

## Solution

Since $(x - 1)^2 \ge 0$ and $(x - 2)^2 \ge 0$, the sign of $f'$ is determined by $(x - 3)(x - 4)$ except at $x = 1, 2$ where $f'$ merely touches zero.

- Near $x = 1$ and $x = 2$: $f'$ does not change sign (even multiplicity): neither a maximum nor a minimum.
- $(x - 3)(x - 4) > 0$ for $x < 3$ or $x > 4$, and $< 0$ for $3 < x < 4$. So at $x = 3$: $+\to-$ (local maximum), at $x = 4$: $-\to+$ (local minimum).

(a) Local minimum: $x = 4$. (b) Local maximum: $x = 3$.
