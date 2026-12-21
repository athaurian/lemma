---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 54
question_label: "54"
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

54. Theorem 1.4.1(c)

## Hint

Interchange the order of the two finite sums.

## Solution

Theorem 1.4.1(c) states $A(BC)=(AB)C$. The $ij$ entry of $A(BC)$ is
$$\sum_l a_{il}(BC)_{lj}=\sum_l a_{il}\sum_k b_{lk}c_{kj}=\sum_k\Big(\sum_l a_{il}b_{lk}\Big)c_{kj}=\sum_k (AB)_{ik}c_{kj},$$
which is the $ij$ entry of $(AB)C$. Sizes agree, so the matrices are equal.
