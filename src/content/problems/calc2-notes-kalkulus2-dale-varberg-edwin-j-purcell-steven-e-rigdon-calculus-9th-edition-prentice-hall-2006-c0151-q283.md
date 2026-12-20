---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q283
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q283.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

The first derivative $f'$ is given. Find all values of $x$ that make the function $f$ (a) a local minimum and (b) a local maximum.

$$f'(x) = -(x - 1)(x - 2)(x - 3)(x - 4)$$

## Hint

All four zeros are simple, so $f'$ changes sign at each one; determine the sign pattern from the leading behavior.

## Solution

The zeros are $x = 1, 2, 3, 4$, all of odd (first) multiplicity, so $f'$ changes sign at each.

For $x > 4$: all factors positive, so $f' < 0$ (because of the minus sign). Moving leftward through each simple zero flips the sign:

- $x \in (3, 4)$: $f' > 0$, and $x \in (2, 3)$: $f' < 0$, so $x = 3$ changes $-\to+$: local minimum. At $x=4$: $f'$ changes $+\to-$: local maximum.
- $x \in (1, 2)$: $f' > 0$, so at $x = 2$: $+\to-$ (local maximum), and at $x = 1$: $-\to+$ (local minimum).

(a) Local minima: $x = 1$ and $x = 3$. (b) Local maxima: $x = 2$ and $x = 4$.
