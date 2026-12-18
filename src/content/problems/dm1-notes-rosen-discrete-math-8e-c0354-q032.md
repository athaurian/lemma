---
id: dm1-notes-rosen-discrete-math-8e-c0354-q032
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 32
question_label: '32'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q036
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q036
- dm1-notes-rosen-discrete-math-8e-c0354-q031
---

## Problem

Prove that 3 divides $n^3 + 2n$ whenever $n$ is a positive integer.

## Hint

Basis $n = 1$. In the inductive step write $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + k + 1)$.

## Solution

Let $P(n)$ be the statement $3 \mid n^3 + 2n$.

**Basis step ($n = 1$).** $1^3 + 2 = 3$ is divisible by 3.

**Inductive step.** Assume $3 \mid k^3 + 2k$. Then
$$(k+1)^3 + 2(k+1) = k^3 + 3k^2 + 3k + 1 + 2k + 2 = (k^3 + 2k) + 3(k^2 + k + 1).$$
The first term is divisible by 3 by the inductive hypothesis and the second is 3 times an integer, so the sum is divisible by 3. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $3 \mid n^3 + 2n$ for every positive integer $n$.
