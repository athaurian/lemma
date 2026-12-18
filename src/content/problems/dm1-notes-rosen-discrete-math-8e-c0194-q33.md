---
id: dm1-notes-rosen-discrete-math-8e-c0194-q33
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 33
question_label: '2.4 #33'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q33.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q34
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q34
---

## Problem

Compute each of these double sums.

a) $\sum_{i=1}^{2} \sum_{j=1}^{3} (i + j)$

b) $\sum_{i=0}^{2} \sum_{j=0}^{3} (2i + 3j)$

c) $\sum_{i=1}^{3} \sum_{j=0}^{2} i$

d) $\sum_{i=0}^{2} \sum_{j=1}^{3} ij$

## Hint

Evaluate the inner sum for each fixed value of the outer index, then add the results.

## Solution

a) For $i = 1$: $2+3+4 = 9$. For $i = 2$: $3+4+5 = 12$. Total: $\boxed{21}$.

b) For $i = 0$: $0+3+6+9 = 18$. For $i = 1$: $2+5+8+11 = 26$. For $i = 2$: $4+7+10+13 = 34$. Total: $\boxed{78}$.

c) The inner sum is $3i$, so $\sum_{i=1}^{3} 3i = 3(1+2+3) = \boxed{18}$.

d) The inner sum is $6i$, so $\sum_{i=0}^{2} 6i = 6(0+1+2) = \boxed{18}$.
