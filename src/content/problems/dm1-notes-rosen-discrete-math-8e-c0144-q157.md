---
id: dm1-notes-rosen-discrete-math-8e-c0144-q157
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 31
question_label: '31'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q157.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q156
---

## Problem

31. Let $f(x) = \lfloor x^2/3 \rfloor$. Find $f(S)$ if

a) $S = \{-2, -1, 0, 1, 2, 3\}$. $\quad$ b) $S = \{0, 1, 2, 3, 4, 5\}$. $\quad$ c) $S = \{1, 5, 7, 11\}$. $\quad$ d) $S = \{2, 6, 10, 14\}$.

## Hint

Square each element, divide by 3, then round down. Repetitions collapse, so collect distinct results.

## Solution

a) $x^2/3$ for $x = -2,-1,0,1,2,3$: $4/3, 1/3, 0, 1/3, 4/3, 3$. Floors: $1, 0, 0, 0, 1, 3$, so $f(S) = \boxed{\{0, 1, 3\}}$.

b) $x^2 = 0, 1, 4, 9, 16, 25$ and dividing by 3: $0, 0.33, 1.33, 3, 5.33, 8.33$. Floors: $f(S) = \boxed{\{0, 1, 3, 5, 8\}}$.

c) $x^2 = 1, 25, 49, 121$: $f(S) = \boxed{\{0, 8, 16, 40\}}$.

d) $x^2 = 4, 36, 100, 196$: $4/3, 12, 100/3, 196/3$, floors $f(S) = \boxed{\{1, 12, 33, 65\}}$.
