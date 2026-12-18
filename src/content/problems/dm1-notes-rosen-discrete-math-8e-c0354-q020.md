---
id: dm1-notes-rosen-discrete-math-8e-c0354-q020
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 20
question_label: '20'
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
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q021
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q021
---

## Problem

Prove that $3^n < n!$ if $n$ is an integer greater than 6.

## Hint

Basis $n = 7$. In the inductive step use $3 < k+1$ for $k \ge 7$.

## Solution

Let $P(n)$ be the inequality $3^n < n!$ for an integer $n > 6$.

**Basis step ($n = 7$).** $3^7 = 2187 < 5040 = 7!$.

**Inductive step.** Assume $P(k)$: $3^k < k!$, for an arbitrary integer $k \ge 7$. Then
$$3^{k+1} = 3 \cdot 3^k < 3 \cdot k! < (k+1) \cdot k! = (k+1)!,$$
where $3 < k+1$ because $k \ge 7$. This is $P(k+1)$.

**Conclusion.** By mathematical induction, $3^n < n!$ for every integer $n > 6$.
