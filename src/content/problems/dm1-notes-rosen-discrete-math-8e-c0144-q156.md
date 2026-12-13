---
id: dm1-notes-rosen-discrete-math-8e-c0144-q156
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 30
question_label: '30'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q156.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q157
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q157
---

## Problem

30. Let $S = \{-1, 0, 2, 4, 7\}$. Find $f(S)$ if

a) $f(x) = 1$. $\quad$ b) $f(x) = 2x + 1$. $\quad$ c) $f(x) = \lceil x/5 \rceil$. $\quad$ d) $f(x) = \lfloor (x^2 + 1)/3 \rfloor$.

## Hint

$f(S) = \{f(x) \mid x \in S\}$: evaluate on each element and collect the results (repetitions collapse).

## Solution

a) $f(S) = \boxed{\{1\}}$ (constant function).

b) $f(S) = \boxed{\{-1, 1, 5, 9, 15\}}$ (from $-1, 0, 2, 4, 7$: values $2x+1 = -1, 1, 5, 9, 15$).

c) $\lceil x/5 \rceil$: for $x = -1, 0, 2, 4, 7$ the values are $0, 0, 1, 1, 2$, so $f(S) = \boxed{\{0, 1, 2\}}$.

d) $\lfloor (x^2+1)/3 \rfloor$: $x=-1 \to \lfloor 2/3 \rfloor = 0$; $0 \to \lfloor 1/3 \rfloor = 0$; $2 \to \lfloor 5/3 \rfloor = 1$; $4 \to \lfloor 17/3 \rfloor = 5$; $7 \to \lfloor 50/3 \rfloor = 16$. So $f(S) = \boxed{\{0, 1, 5, 16\}}$.
