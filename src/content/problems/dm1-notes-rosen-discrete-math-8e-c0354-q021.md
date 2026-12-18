---
id: dm1-notes-rosen-discrete-math-8e-c0354-q021
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 21
question_label: '21'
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
- dm1-notes-rosen-discrete-math-8e-c0354-q020
---

## Problem

Prove that $2^n > n^2$ if $n$ is an integer greater than 4.

## Hint

Basis $n = 5$. In the inductive step reduce $(k+1)^2 < 2k^2$ to $k^2 - 2k - 1 > 0$, which holds for $k \ge 5$.

## Solution

Let $P(n)$ be the inequality $2^n > n^2$ for an integer $n > 4$.

**Basis step ($n = 5$).** $2^5 = 32 > 25 = 5^2$.

**Inductive step.** Assume $P(k)$: $2^k > k^2$, for an arbitrary integer $k \ge 5$. Then
$$2^{k+1} = 2 \cdot 2^k > 2k^2.$$
Now $2k^2 - (k+1)^2 = k^2 - 2k - 1 = (k-1)^2 - 2 > 0$ for $k \ge 5$, so $(k+1)^2 < 2k^2$. Hence $2^{k+1} > (k+1)^2$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, $2^n > n^2$ for every integer $n > 4$.
