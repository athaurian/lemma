---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, prove that the stated property is a similarity invariant.

Invertibility

## Hint

A square matrix is invertible exactly when its determinant is nonzero, and the determinant is a similarity invariant.

## Solution

Suppose $B = P^{-1}AP$. Then

$$\det(B) = \det(P^{-1}AP) = \det(P^{-1})\det(A)\det(P) = \det(A),$$

because $\det(P^{-1})\det(P) = \det(P^{-1}P) = \det(I) = 1$. A square matrix is invertible if and only if its determinant is nonzero, so $B$ is invertible exactly when $A$ is. Hence invertibility is a similarity invariant.
