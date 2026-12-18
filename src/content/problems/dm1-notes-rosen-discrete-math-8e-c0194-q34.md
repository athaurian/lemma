---
id: dm1-notes-rosen-discrete-math-8e-c0194-q34
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 34
question_label: '2.4 #34'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q34.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q33
---

## Problem

Compute each of these double sums.

a) $\sum_{i=1}^{3} \sum_{j=1}^{2} (i - j)$

b) $\sum_{i=0}^{3} \sum_{j=0}^{2} (3i + 2j)$

c) $\sum_{i=1}^{3} \sum_{j=0}^{2} j$

d) $\sum_{i=0}^{2} \sum_{j=0}^{3} i^2 j^3$

## Hint

Compute the inner sum first for each fixed outer index, then add. In (d) the double sum factors as a product of two single sums.

## Solution

a) For $i = 1$: $0 + (-1) = -1$. For $i = 2$: $1 + 0 = 1$. For $i = 3$: $2 + 1 = 3$. Total: $\boxed{3}$.

b) For $i = 0$: $0+2+4 = 6$. For $i = 1$: $3+5+7 = 15$. For $i = 2$: $6+8+10 = 24$. For $i = 3$: $9+11+13 = 33$. Total: $\boxed{78}$.

c) The inner sum is $0+1+2 = 3$, so the total is $3 \cdot 3 = \boxed{9}$.

d) $\left(\sum_{i=0}^{2} i^2\right)\left(\sum_{j=0}^{3} j^3\right) = (0+1+4)(0+1+8+27) = 5 \cdot 36 = \boxed{180}$.
