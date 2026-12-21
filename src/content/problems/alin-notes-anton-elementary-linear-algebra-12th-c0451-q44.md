---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 44
question_label: "7.5 Exercise 44"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove that if $A$ is an invertible matrix, then $A^{*}$ is invertible, and $(A^{*})^{-1} = (A^{-1})^{*}$.

## Hint

Take the conjugate transpose of both sides of $AA^{-1} = A^{-1}A = I$.

## Solution

Since $AA^{-1} = A^{-1}A = I$, applying the product rule $(XY)^{*} = Y^{*}X^{*}$ gives
$$(A^{-1})^{*}A^{*} = I^{*} = I \quad \text{and} \quad A^{*}(A^{-1})^{*} = I.$$
These two equations show that $A^{*}$ is invertible and that its inverse is $(A^{-1})^{*}$.
