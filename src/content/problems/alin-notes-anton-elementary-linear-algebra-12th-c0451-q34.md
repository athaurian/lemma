---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 34
question_label: "7.5 Exercise 34"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What relationship must exist between a matrix and its inverse if it is both Hermitian and unitary?

## Hint

Unitary means $AA^{*} = I$, and Hermitian means $A^{*} = A$.

## Solution

If $A$ is unitary then $AA^{*} = I$, and if it is Hermitian then $A^{*} = A$. Substituting,
$$A^{2} = AA = AA^{*} = I.$$
So $A$ is its own inverse, $A^{-1} = A$ (in particular such a matrix is invertible and satisfies $A^{2} = I$).
