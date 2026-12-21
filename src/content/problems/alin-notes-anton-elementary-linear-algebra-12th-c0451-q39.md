---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 39
question_label: "7.5 Exercise 39"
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

Working with Proofs. Prove that if $A$ is a unitary matrix, then so is $A^{*}$.

## Hint

Use $(A^{*})^{*} = A$ and the fact that $AA^{*} = A^{*}A = I$.

## Solution

If $A$ is unitary then $AA^{*} = A^{*}A = I$. To show $A^{*}$ is unitary we must show that $(A^{*})(A^{*})^{*} = (A^{*})^{*}(A^{*}) = I$. Since $(A^{*})^{*} = A$, both equalities become $A^{*}A = AA^{*} = I$, which holds. Hence $A^{*}$ is unitary (with inverse $A$).
