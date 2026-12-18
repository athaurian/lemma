---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q037"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 37
question_label: "37*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $n$ is a positive integer, then 133 divides $11^{n+1} + 12^{2n-1}$.

## Hint

Basis $n = 1$: $121 + 12 = 133$. In the inductive step write $11^{k+2} + 12^{2k+1} = 11(11^{k+1} + 12^{2k-1}) + 133 \cdot 12^{2k-1}$.

## Solution

Let $P(n)$ be the statement $133 \mid 11^{n+1} + 12^{2n-1}$.

**Basis step ($n = 1$).** $11^2 + 12^1 = 133$ is divisible by 133.

**Inductive step.** Assume $133 \mid 11^{k+1} + 12^{2k-1}$. Then
$$11^{k+2} + 12^{2k+1} = 11 \cdot 11^{k+1} + 144 \cdot 12^{2k-1} = 11\bigl(11^{k+1} + 12^{2k-1}\bigr) + 133 \cdot 12^{2k-1}.$$
The first term is divisible by 133 by the inductive hypothesis and the second is 133 times an integer, so the sum is divisible by 133. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $133 \mid 11^{n+1} + 12^{2n-1}$ for every positive integer $n$.
