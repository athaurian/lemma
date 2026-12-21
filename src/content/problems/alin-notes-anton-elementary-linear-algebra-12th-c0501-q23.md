---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 23
question_label: "23"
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

Complete the proof below by justifying each step.

Hypothesis: $A$ and $B$ are similar matrices.

Conclusion: $A$ and $B$ have the same characteristic polynomial.

Proof: (1) $\det(\lambda I - B) = \det(\lambda I - P^{-1}AP)$

(2) $= \det(\lambda P^{-1}P - P^{-1}AP)$

(3) $= \det(P^{-1}(\lambda I - A)P)$

(4) $= \det(P^{-1})\det(\lambda I - A)\det(P)$

(5) $= \det(P^{-1})\det(P)\det(\lambda I - A)$

(6) $= \det(\lambda I - A)$

## Hint

Use $B = P^{-1}AP$, the fact that $\lambda I = \lambda P^{-1}P$, and the multiplicativity of the determinant.

## Solution

(1) Definition of similarity: $B = P^{-1}AP$ for some invertible matrix $P$.

(2) $\lambda I = \lambda(P^{-1}P)$ and $\lambda$ is a scalar, so $\lambda I = \lambda P^{-1}P$.

(3) Factor out $P^{-1}$ on the left and $P$ on the right: $\lambda P^{-1}P - P^{-1}AP = P^{-1}(\lambda I - A)P$.

(4) The determinant is multiplicative: $\det(XYZ) = \det(X)\det(Y)\det(Z)$.

(5) Determinants are scalars, so the factors commute.

(6) $\det(P^{-1})\det(P) = \det(P^{-1}P) = \det(I) = 1$.

Thus $\det(\lambda I - B) = \det(\lambda I - A)$, meaning $A$ and $B$ have the same characteristic polynomial.
