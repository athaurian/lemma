---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 142
question_label: "7.3 Exercise 26"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q142.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, show that the matrix $A$ is positive definite first by using Theorem 7.3.2 and then by using Theorem 7.3.4.

26. a. $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 3 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix}$

## Hint

Positive definiteness can be checked from the eigenvalues (Theorem 7.3.2) or from the leading principal minors (Theorem 7.3.4). Carry out the eigenvalue check first, then the minor check.

## Solution

**a.** The characteristic polynomial is $(2 - \lambda)^2 - 1$, so the eigenvalues are $1$ and $3$. Both are positive (Theorem 7.3.2). The leading principal minors are $\Delta_1 = 2$ and $\Delta_2 = 4 - 1 = 3$, both positive (Theorem 7.3.4).

**b.** The characteristic polynomial is
$$\det(A - \lambda I) = (3 - \lambda)[(2 - \lambda)(3 - \lambda) - 2],$$
so the eigenvalues are $1$, $3$, $4$, all positive (Theorem 7.3.2). The leading principal minors are
$$\Delta_1 = 3, \qquad \Delta_2 = 6 - 1 = 5, \qquad \Delta_3 = 3 \cdot 5 - 3 = 12,$$
where expanding the determinant along the first row gives $\Delta_3 = 3(6 - 1) - 1(3 - 0) = 12$. All are positive (Theorem 7.3.4).
