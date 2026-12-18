---
id: dm1-notes-rosen-discrete-math-8e-c0354-q022
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises
paper_slug: dm1-rosen-8e-c0354-s51
question_number: 22
question_label: '22'
points: null
language: en
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0354-q022.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q023
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q023
---

## Problem

For which nonnegative integers $n$ is $n^2 \le n!$? Prove your answer.

## Hint

Check small values: the inequality holds at $n = 0, 1$, fails at $n = 2, 3$, holds at $n = 4$, and then grows. Prove it stays true for $n \ge 4$ by induction.

## Solution

**Answer.** $n^2 \le n!$ exactly for $n = 0$, $n = 1$, and all integers $n \ge 4$.

**Small cases.** $0^2 = 0 \le 1 = 0!$, $1^2 = 1 \le 1 = 1!$, $2^2 = 4 > 2$, $3^2 = 9 > 6 = 3!$, and $4^2 = 16 \le 24 = 4!$.

**Claim.** $n^2 \le n!$ for every $n \ge 4$, proved by induction. Basis $n = 4$ was checked. Assume $k^2 \le k!$ for some $k \ge 4$. Then
$$(k+1)^2 = k^2\left(1 + \frac1k\right)^2 \le k!\left(1 + \frac1k\right)^2.$$
Since $(1 + \frac1k)^2 \le k+1$ is equivalent to $(k+1)^2 \le k^2(k+1)$, that is, $k+1 \le k^2$, which holds for $k \ge 2$, we get $(k+1)^2 \le k!(k+1) = (k+1)!$.

Hence the inequality holds precisely for $\boxed{n \in \{0, 1\} \cup \{n : n \ge 4\}}$.
