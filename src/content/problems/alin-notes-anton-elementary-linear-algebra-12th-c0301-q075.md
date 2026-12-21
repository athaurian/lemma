---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q075"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 75
question_label: "5.1 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q075.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

$$A = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$, factor the cubic, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 & -1 \\ -1 & \lambda & -1 \\ -1 & -1 & \lambda \end{vmatrix}.$$

Expanding along the first row:

$$\det(\lambda I - A) = \lambda(\lambda^{2} - 1) + 1(-\lambda - 1) - 1(1 + \lambda) = \lambda^{3} - \lambda - \lambda - 1 - 1 - \lambda = \lambda^{3} - 3\lambda - 2.$$

Since $\lambda = 2$ is a root ($8 - 6 - 2 = 0$), factor:

$$\lambda^{3} - 3\lambda - 2 = (\lambda - 2)(\lambda^{2} + 2\lambda + 1) = (\lambda - 2)(\lambda + 1)^{2}.$$

The characteristic equation is $(\lambda - 2)(\lambda + 1)^{2} = 0$, so the eigenvalues are $\lambda = 2$ and $\lambda = -1$.

For $\lambda = 2$: $2I - A = \begin{bmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{bmatrix}$ gives $x_{1} = x_{2} = x_{3}$, so a basis is $\{(1, 1, 1)\}$.

For $\lambda = -1$: $-I - A = \begin{bmatrix} -1 & -1 & -1 \\ -1 & -1 & -1 \\ -1 & -1 & -1 \end{bmatrix}$ gives $x_{1} + x_{2} + x_{3} = 0$, so a basis is $\{(-1, 1, 0), (-1, 0, 1)\}$.
