---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

37. Prove that if $A$ is a square matrix, then $\det(A^{T}A) = \det(AA^{T})$.

## Hint

Use the multiplicative property of determinants and the fact that a matrix and its transpose have equal determinants.

## Solution

By multiplicativity,

$$\det(A^{T}A) = \det(A^{T})\det(A) = \det(A)\det(A) = \det(A)^2,$$

and similarly

$$\det(AA^{T}) = \det(A)\det(A^{T}) = \det(A)^2.$$

Both quantities equal $\det(A)^2$, so they are equal to each other.
