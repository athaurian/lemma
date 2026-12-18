---
id: dm1-notes-rosen-discrete-math-8e-c0428-q190
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 15
question_label: 6.4 Exercise 15
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q190.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q189
---

## Problem

Give a formula for the coefficient of $x^k$ in the expansion of $(x^2 - 1/x)^{100}$, where $k$ is an integer.

## Hint

The $j$-th term is $\binom{100}{j}(-1)^j x^{200-3j}$.

## Solution

The $j$-th term is $\binom{100}{j}(x^2)^{100-j}(-1/x)^j = \binom{100}{j}(-1)^j x^{200-3j}$. Hence the coefficient of $x^k$ is
$$\boxed{\binom{100}{j}(-1)^j} \quad\text{with } j = \frac{200-k}{3},$$
when $200-k$ is divisible by $3$ and $0 \le j \le 100$, and $0$ otherwise.
