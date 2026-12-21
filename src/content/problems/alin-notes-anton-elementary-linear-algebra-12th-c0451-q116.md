---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 116
question_label: "8.2 Exercise 12"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $E$ be a fixed $2 \times 2$ elementary matrix. Does the formula $T(A) = EA$ define a one-to-one linear operator on $M_{22}$? Explain your reasoning.

## Hint

Elementary matrices are invertible.

## Solution

Yes. The map is linear by distributivity of matrix multiplication. If $T(A) = EA = 0$, multiplying on the left by $E^{-1}$ gives $A = 0$, so the kernel is $\{0\}$ and $T$ is one-to-one. Since $M_{22}$ is finite-dimensional, $T$ is also onto (with inverse $A \mapsto E^{-1}A$).
