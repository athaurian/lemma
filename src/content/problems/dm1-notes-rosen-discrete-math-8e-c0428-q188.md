---
id: dm1-notes-rosen-discrete-math-8e-c0428-q188
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 13
question_label: 6.4 Exercise 13
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q188.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q187
---

## Problem

Use the binomial theorem to find the coefficient of $x^ay^b$ in the expansion of $(2x^3 - 4y^2)^7$, where

a) $a = 9$, $b = 8$.

b) $a = 8$, $b = 9$.

c) $a = 0$, $b = 14$.

d) $a = 12$, $b = 6$.

e) $a = 18$, $b = 2$.

## Hint

The $j$-th term is $\binom{7}{j}2^{7-j}(-4)^j x^{3(7-j)}y^{2j}$.

## Solution

The $j$-th term is $\binom{7}{j}2^{7-j}(-4)^j x^{21-3j}y^{2j}$.

a) $a=9$, $b=8$ gives $j=4$: $\binom{7}{4}2^3(-4)^4 = 35 \cdot 8 \cdot 256 = \boxed{71{,}680}$.

b) $a=8$, $b=9$: $21-3j=8$ is impossible, so $\boxed{0}$.

c) $a=0$, $b=14$ gives $j=7$: $(-4)^7 = \boxed{-16{,}384}$.

d) $a=12$, $b=6$ gives $j=3$: $\binom{7}{3}2^4(-4)^3 = 35 \cdot 16 \cdot (-64) = \boxed{-35{,}840}$.

e) $a=18$, $b=2$ gives $j=1$: $\binom{7}{1}2^6(-4) = \boxed{-1792}$.
