---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 53
question_label: "53"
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

53. Theorem 1.4.1(f)

## Hint

Expand both products with the summation definition.

## Solution

Theorem 1.4.1(f) states $A(B-C)=AB-AC$. The $ij$ entry of the left side is
$$\sum_k a_{ik}(b_{kj}-c_{kj})=\sum_k a_{ik}b_{kj}-\sum_k a_{ik}c_{kj}=(AB)_{ij}-(AC)_{ij},$$
which is the $ij$ entry of $AB-AC$. Sizes agree, so the matrices are equal.
