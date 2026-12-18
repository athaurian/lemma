---
id: dm1-notes-rosen-discrete-math-8e-c0354-q031
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 31
question_label: '31'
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
- dm1-notes-rosen-discrete-math-8e-c0354-q032
---

## Problem

Prove that 2 divides $n^2 + n$ whenever $n$ is a positive integer.

## Hint

Basis $n = 1$. In the inductive step write $(k+1)^2 + (k+1) = (k^2 + k) + 2(k+1)$.

## Solution

Let $P(n)$ be the statement $2 \mid n^2 + n$.

**Basis step ($n = 1$).** $1^2 + 1 = 2$ is divisible by 2.

**Inductive step.** Assume $2 \mid k^2 + k$ for an arbitrary positive integer $k$. Then
$$(k+1)^2 + (k+1) = k^2 + 3k + 2 = (k^2 + k) + 2(k+1),$$
a sum of two even integers, hence even. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $2 \mid n^2 + n$ for every positive integer $n$.
