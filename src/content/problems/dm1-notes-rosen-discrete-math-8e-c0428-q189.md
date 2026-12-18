---
id: dm1-notes-rosen-discrete-math-8e-c0428-q189
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 14
question_label: 6.4 Exercise 14
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q189.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0428-q190
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q190
---

## Problem

Give a formula for the coefficient of $x^k$ in the expansion of $(x + 1/x)^{100}$, where $k$ is an integer.

## Hint

The $j$-th term is $\binom{100}{j}x^{100-2j}$, so solve $100 - 2j = k$.

## Solution

The $j$-th term is $\binom{100}{j}x^{100-j}x^{-j} = \binom{100}{j}x^{100-2j}$. Hence the coefficient of $x^k$ is
$$\boxed{\binom{100}{(100-k)/2}}$$
when $k$ is even with $|k| \le 100$, and $\boxed{0}$ otherwise.
