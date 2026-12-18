---
id: dm1-notes-rosen-discrete-math-8e-c0354-q023
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 23
question_label: '23'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q023.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q022
---

## Problem

For which nonnegative integers $n$ is $2n + 3 \le 2^n$? Prove your answer.

## Hint

Check $n = 0, \ldots, 5$: the inequality first holds at $n = 4$. For the inductive step use $2 \le 2^k$.

## Solution

**Answer.** $2n + 3 \le 2^n$ exactly for integers $\boxed{n \ge 4}$.

**Small cases.** For $n = 0, 1, 2, 3$ the left side is $3, 5, 7, 9$ while $2^n$ is $1, 2, 4, 8$, so the inequality fails. For $n = 4$ it reads $11 \le 16$, which is true.

**Claim.** $2n+3 \le 2^n$ for every $n \ge 4$, proved by induction. Basis $n = 4$ was checked. Assume $2k+3 \le 2^k$ for some $k \ge 4$. Then
$$2(k+1) + 3 = (2k+3) + 2 \le 2^k + 2 \le 2^k + 2^k = 2^{k+1},$$
where $2 \le 2^k$ for $k \ge 1$. This is the claim for $k+1$.
