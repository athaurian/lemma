---
id: dm1-notes-rosen-discrete-math-8e-c0354-q034
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 34
question_label: '34'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q033
---

## Problem

Prove that 6 divides $n^3 - n$ whenever $n$ is a nonnegative integer.

## Hint

Basis $n = 0$. In the inductive step write $(k+1)^3 - (k+1) = (k^3 - k) + 3k(k+1)$ and note $k(k+1)$ is even.

## Solution

Let $P(n)$ be the statement $6 \mid n^3 - n$.

**Basis step ($n = 0$).** $0^3 - 0 = 0$ is divisible by 6.

**Inductive step.** Assume $6 \mid k^3 - k$. Then
$$(k+1)^3 - (k+1) = k^3 + 3k^2 + 3k + 1 - k - 1 = (k^3 - k) + 3k(k+1).$$
The first term is divisible by 6 by the inductive hypothesis. The product $k(k+1)$ is even (one of two consecutive integers is even), so $3k(k+1)$ is divisible by 6. Hence the sum is divisible by 6, which is $P(k+1)$.

**Conclusion.** By mathematical induction, $6 \mid n^3 - n$ for every nonnegative integer $n$.
