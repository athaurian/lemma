---
id: dm1-notes-rosen-discrete-math-8e-c0354-q036
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 36
question_label: 36*
points: null
language: en
topics:
- mathematical-induction
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q032
- dm1-notes-rosen-discrete-math-8e-c0354-q031
---

## Problem

Prove that 21 divides $4^{n+1} + 5^{2n-1}$ whenever $n$ is a positive integer.

## Hint

Basis $n = 1$: $16 + 5 = 21$. In the inductive step write $4^{k+2} + 5^{2k+1} = 4(4^{k+1} + 5^{2k-1}) + 21 \cdot 5^{2k-1}$.

## Solution

Let $P(n)$ be the statement $21 \mid 4^{n+1} + 5^{2n-1}$.

**Basis step ($n = 1$).** $4^2 + 5^1 = 21$ is divisible by 21.

**Inductive step.** Assume $21 \mid 4^{k+1} + 5^{2k-1}$. Then
$$4^{k+2} + 5^{2k+1} = 4 \cdot 4^{k+1} + 25 \cdot 5^{2k-1} = 4\bigl(4^{k+1} + 5^{2k-1}\bigr) + 21 \cdot 5^{2k-1}.$$
The first term is divisible by 21 by the inductive hypothesis and the second is 21 times an integer, so the sum is divisible by 21. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $21 \mid 4^{n+1} + 5^{2n-1}$ for every positive integer $n$.
