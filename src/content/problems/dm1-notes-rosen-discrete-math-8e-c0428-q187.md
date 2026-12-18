---
id: dm1-notes-rosen-discrete-math-8e-c0428-q187
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 12
question_label: 6.4 Exercise 12
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q187.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0428-q188
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q188
---

## Problem

Use the binomial theorem to find the coefficient of $x^ay^b$ in the expansion of $(5x^2 + 2y^3)^6$, where

a) $a = 6$, $b = 9$.

b) $a = 2$, $b = 15$.

c) $a = 3$, $b = 12$.

d) $a = 12$, $b = 0$.

e) $a = 8$, $b = 9$.

## Hint

The $j$-th term is $\binom{6}{j}5^{6-j}2^j x^{2(6-j)}y^{3j}$, so $a = 2(6-j)$ and $b = 3j$ must both hold.

## Solution

The $j$-th term is $\binom{6}{j}5^{6-j}2^j x^{12-2j}y^{3j}$.

a) $a=6$, $b=9$ gives $j=3$: $\binom{6}{3}5^3 2^3 = 20 \cdot 125 \cdot 8 = \boxed{20{,}000}$.

b) $a=2$, $b=15$ gives $j=5$: $\binom{6}{5}5 \cdot 32 = \boxed{960}$.

c) $a=3$, $b=12$: $12-2j=3$ is impossible, so the coefficient is $\boxed{0}$.

d) $a=12$, $b=0$ gives $j=0$: $5^6 = \boxed{15{,}625}$.

e) $a=8$, $b=9$: $b=9$ forces $j=3$, but then $a=6 \ne 8$, so the coefficient is $\boxed{0}$.
