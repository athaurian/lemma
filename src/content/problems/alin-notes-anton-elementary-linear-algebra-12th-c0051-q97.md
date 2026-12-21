---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 51-58, prove the stated result.

58. Theorem 1.4.8(e)

## Hint

Expand $(AB)_{ji}$ with the summation definition and regroup.

## Solution

Theorem 1.4.8(e) states $(AB)^T=B^TA^T$. The $ij$ entry of the left side is
$$(AB)_{ji}=\sum_k a_{jk}b_{ki}.$$
The $ij$ entry of $B^TA^T$ is $\sum_k (B^T)_{ik}(A^T)_{kj}=\sum_k b_{ki}a_{jk}$, the same sum. Sizes agree, so the matrices are equal.
