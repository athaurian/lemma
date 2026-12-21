---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3, Exercise Set 9.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es93"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 546)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, suppose $A$ and $B$ are $n \times n$ matrices and $c$ is a real number.

If $A$ is a diagonal matrix and $k$ is a positive integer, how many flops are required to compute $A^k$?

## Hint

For a diagonal matrix, powers act entry by entry.

## Solution

If $A = \operatorname{diag}(a_1, \ldots, a_n)$, then $A^k = \operatorname{diag}(a_1^k, \ldots, a_n^k)$. Multiplying two diagonal matrices costs $n$ multiplications, so computing $A^k$ by repeated multiplication costs $n(k-1)$ multiplications. Using binary exponentiation for each diagonal entry instead reduces this to about $n\lceil \log_2 k \rceil$ multiplications.
