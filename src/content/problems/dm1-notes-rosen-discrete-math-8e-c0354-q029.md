---
id: dm1-notes-rosen-discrete-math-8e-c0354-q029
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 29
question_label: 29*
points: null
language: en
topics:
- mathematical-induction
- functions-and-sequences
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
- dm1-notes-rosen-discrete-math-8e-c0354-q008
- dm1-notes-rosen-discrete-math-8e-c0354-q007
- dm1-notes-rosen-discrete-math-8e-c0354-q005
---

## Problem

Prove that $H_{2^n} \le 1 + n$ whenever $n$ is a nonnegative integer.

## Hint

Basis $n = 0$: $H_1 = 1$. In the inductive step $H_{2^{k+1}} = H_{2^k} + \sum_{j=2^k+1}^{2^{k+1}} \frac1j$ and each of the $2^k$ new terms is at most $\frac{1}{2^k}$.

## Solution

Recall that $H_m = 1 + \frac12 + \cdots + \frac1m$ denotes the $m$th harmonic number. Let $P(n)$ be $H_{2^n} \le 1 + n$ for a nonnegative integer $n$.

**Basis step ($n = 0$).** $H_{2^0} = H_1 = 1 \le 1 + 0$.

**Inductive step.** Assume $P(k)$: $H_{2^k} \le 1 + k$. Then
$$H_{2^{k+1}} = H_{2^k} + \sum_{j=2^k+1}^{2^{k+1}} \frac1j \le (1+k) + \sum_{j=2^k+1}^{2^{k+1}} \frac{1}{2^k} = (1+k) + 2^k \cdot \frac{1}{2^k} = 1 + (k+1),$$
because each of the $2^k$ terms in the sum is at most $\frac{1}{2^k}$ (the smallest denominator is $2^k+1 > 2^k$). This is $P(k+1)$.

**Conclusion.** By mathematical induction, $H_{2^n} \le 1 + n$ for every nonnegative integer $n$.
