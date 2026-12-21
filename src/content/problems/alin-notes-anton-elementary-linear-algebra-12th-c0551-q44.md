---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 44
question_label: "12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 558 / book p. 544)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Do orthogonally similar matrices have the same singular values? Justify your answer.

## Hint

Orthogonal similarity means $B = Q^T A Q$ with $Q$ orthogonal. Compare $B^T B$ with $A^T A$.

## Solution

Yes. Suppose $B$ is orthogonally similar to $A$, that is, $B = Q^T A Q$ for some orthogonal matrix $Q$ ($Q^T Q = I$). Then
$$
B^T B = (Q^T A Q)^T (Q^T A Q) = Q^T A^T Q \, Q^T A Q = Q^T (A^T A) Q.
$$
Thus $B^T B$ is similar to $A^T A$, so the two have the same characteristic polynomial and the same eigenvalues. The singular values of a matrix are the square roots of the eigenvalues of its transpose times itself, so $B$ and $A$ have the same singular values.

Geometrically, orthogonal transformations preserve lengths, so the factors $Q$ and $Q^T$ do not change how much a matrix stretches vectors.
