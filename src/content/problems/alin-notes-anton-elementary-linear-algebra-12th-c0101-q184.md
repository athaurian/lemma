---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "determinants"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q184.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–18, find all values of $\lambda$ for which $\det(A) = 0$.

$$A = \begin{bmatrix} \lambda - 4 & 4 & 0 \\ -1 & \lambda & 0 \\ 0 & 0 & \lambda - 5 \end{bmatrix}$$

## Hint

The third column has two zeros, so expand along it and factor the remaining quadratic.

## Solution

Expanding along the third column:

$$\det(A) = (\lambda - 5) \begin{vmatrix} \lambda - 4 & 4 \\ -1 & \lambda \end{vmatrix} = (\lambda - 5)\left(\lambda(\lambda - 4) + 4\right) = (\lambda - 5)(\lambda^{2} - 4\lambda + 4).$$

Since $\lambda^{2} - 4\lambda + 4 = (\lambda - 2)^{2}$,

$$\det(A) = (\lambda - 5)(\lambda - 2)^{2}.$$

Setting $\det(A) = 0$ gives $\lambda = 5$ or $\lambda = 2$.
