---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q181.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–18, find all values of $\lambda$ for which $\det(A) = 0$.

$$A = \begin{bmatrix} \lambda - 2 & 1 \\ -5 & \lambda + 4 \end{bmatrix}$$

## Hint

Compute the $2 \times 2$ determinant, then solve the resulting quadratic equation in $\lambda$.

## Solution

$$\det(A) = (\lambda - 2)(\lambda + 4) - (1)(-5) = \lambda^{2} + 2\lambda - 8 + 5 = \lambda^{2} + 2\lambda - 3 = (\lambda + 3)(\lambda - 1).$$

Setting $\det(A) = 0$ gives $\lambda = -3$ or $\lambda = 1$.
