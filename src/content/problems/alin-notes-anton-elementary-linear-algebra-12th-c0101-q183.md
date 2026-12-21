---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "determinants"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q183.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–18, find all values of $\lambda$ for which $\det(A) = 0$.

$$A = \begin{bmatrix} \lambda - 1 & 0 \\ 2 & \lambda + 1 \end{bmatrix}$$

## Hint

Compute the $2 \times 2$ determinant and recognize a difference of squares.

## Solution

$$\det(A) = (\lambda - 1)(\lambda + 1) - (0)(2) = \lambda^{2} - 1 = (\lambda - 1)(\lambda + 1).$$

Setting $\det(A) = 0$ gives $\lambda = 1$ or $\lambda = -1$.
