---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 51
question_label: "Supplementary Exercise 2"
points: null
language: "en"
topics:
  - "determinants"
  - "inner-product-spaces"
difficulty: 3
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

Prove: If $Q$ is an orthogonal matrix, then each entry of $Q$ is the same as its cofactor if $\det(Q) = 1$ and is the negative of its cofactor if $\det(Q) = -1$.

## Hint

Use $Q^{-1} = Q^{T}$ together with the adjoint formula $Q^{-1} = \frac{1}{\det(Q)}\operatorname{adj}(Q)$.

## Solution

For an invertible matrix, $Q^{-1} = \frac{1}{\det(Q)}\operatorname{adj}(Q)$, and for an orthogonal matrix $Q^{-1} = Q^{T}$. Thus
$$\operatorname{adj}(Q) = \det(Q)\,Q^{T}.$$
The $(i,j)$ entry of $\operatorname{adj}(Q)$ is the cofactor $C_{ji}$ of the entry $q_{ji}$, and the $(i,j)$ entry of $Q^{T}$ is $q_{ji}$. Hence
$$C_{ji} = \det(Q)\,q_{ji}$$
for all $i,j$. Renaming indices, the cofactor of any entry $q_{ij}$ equals $\det(Q)\,q_{ij}$. Therefore each entry equals its cofactor when $\det(Q) = 1$, and equals the negative of its cofactor when $\det(Q) = -1$.
