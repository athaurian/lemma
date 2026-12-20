---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q287
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q287.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

The first derivative $f'$ is given. Find all values of $x$ that make the function $f$ (a) a local minimum and (b) a local maximum.

$$f'(x) = x(x - A)(x - B), \quad 0 < A < B$$

## Hint

Three simple zeros: read the sign pattern from the fact that $f'$ is negative for large negative $x$.

## Solution

The zeros are $x = 0$, $x = A$, $x = B$ (with $0 < A < B$), all of odd multiplicity, so $f'$ changes sign at each.

For $x < 0$ all three factors are negative, so $f' < 0$. Hence $f' < 0$ on $(-\infty, 0)$, $f' > 0$ on $(0, A)$, $f' < 0$ on $(A, B)$, and $f' > 0$ on $(B, \infty)$.

- At $x = 0$: $-\to+$, local minimum.
- At $x = A$: $+\to-$, local maximum.
- At $x = B$: $-\to+$, local minimum.

(a) Local minima: $x = 0$ and $x = B$. (b) Local maximum: $x = A$.
