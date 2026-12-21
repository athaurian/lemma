---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 156
question_label: "7.3 Technology Exercise T2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q156.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

T2. Use the eigenvalues of the following matrix to determine whether it is positive definite, negative definite, or indefinite, and then confirm your conclusion using Theorem 7.3.4.
$$A = \begin{bmatrix} -5 & -3 & 0 & 3 & 0 \\ -3 & -2 & 0 & 2 & 0 \\ 0 & 0 & -1 & 1 & 1 \\ 3 & 2 & 1 & -8 & 2 \\ 0 & 0 & 1 & 2 & -7 \end{bmatrix}$$

## Hint

Compute the characteristic polynomial numerically and read the signs of its roots. For Theorem 7.3.4, apply the positive definite test to $-A$.

## Solution

The characteristic polynomial is
$$p(\lambda) = \lambda^5 + 23\lambda^4 + 165\lambda^3 + 398\lambda^2 + 202\lambda + 21,$$
whose roots are approximately
$$-11.62, \quad -7.10, \quad -3.64, \quad -0.50, \quad -0.14.$$
All eigenvalues are negative, so $A$ is **negative definite**.

For Theorem 7.3.4, the leading principal minors of $A$ are
$$-5, \quad 1, \quad -1, \quad 5, \quad -21,$$
which alternate in sign starting with a negative first minor. Equivalently, the leading principal minors of $-A$ are
$$5, \quad 1, \quad 1, \quad 5, \quad 21,$$
all positive, so $-A$ is positive definite by Theorem 7.3.4. Hence $A$ is negative definite, in agreement with the eigenvalue test.
