---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is invertible, then $A + B$ and $I + BA^{-1}$ are both invertible or both not invertible.

## Hint

Factor: $A + B = (I + BA^{-1})A$.

## Solution

Since $A$ is invertible,
$$A + B = A + BA^{-1}A = (I + BA^{-1})A.$$
A product of square matrices is invertible if and only if each factor is invertible. The factor $A$ is invertible by hypothesis, so $A + B$ is invertible if and only if $I + BA^{-1}$ is invertible. Hence they are both invertible or both not invertible.
