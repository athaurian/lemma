---
id: dm1-notes-rosen-discrete-math-8e-c0354-q033
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 33
question_label: '33'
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
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q034
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q034
---

## Problem

Prove that 5 divides $n^5 - n$ whenever $n$ is a nonnegative integer.

## Hint

Basis $n = 0$. In the inductive step expand $(k+1)^5 - (k+1)$ and isolate $k^5 - k$ plus a multiple of 5.

## Solution

Let $P(n)$ be the statement $5 \mid n^5 - n$.

**Basis step ($n = 0$).** $0^5 - 0 = 0$ is divisible by 5.

**Inductive step.** Assume $5 \mid k^5 - k$. By the binomial theorem,
$$(k+1)^5 - (k+1) = (k^5 + 5k^4 + 10k^3 + 10k^2 + 5k + 1) - k - 1 = (k^5 - k) + 5(k^4 + 2k^3 + 2k^2 + k).$$
The first term is divisible by 5 by the inductive hypothesis and the second is 5 times an integer, so the sum is divisible by 5. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $5 \mid n^5 - n$ for every nonnegative integer $n$.
