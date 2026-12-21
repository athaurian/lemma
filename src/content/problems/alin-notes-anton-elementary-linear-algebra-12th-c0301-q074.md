---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q074"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 74
question_label: "5.1 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q074.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

$$A = \begin{bmatrix} 6 & 3 & -8 \\ 0 & -2 & 0 \\ 1 & 0 & -3 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ along the second row, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 6 & -3 & 8 \\ 0 & \lambda + 2 & 0 \\ -1 & 0 & \lambda + 3 \end{vmatrix}.$$

Expanding along the second row:

$$\det(\lambda I - A) = (\lambda + 2)\begin{vmatrix} \lambda - 6 & 8 \\ -1 & \lambda + 3 \end{vmatrix} = (\lambda + 2)\left[(\lambda - 6)(\lambda + 3) + 8\right] = (\lambda + 2)(\lambda^{2} - 3\lambda - 10).$$

Factoring the quadratic, $\lambda^{2} - 3\lambda - 10 = (\lambda - 5)(\lambda + 2)$, so

$$\det(\lambda I - A) = (\lambda + 2)^{2}(\lambda - 5).$$

The characteristic equation is $(\lambda + 2)^{2}(\lambda - 5) = 0$, so the eigenvalues are $\lambda = -2$ and $\lambda = 5$.

For $\lambda = -2$: $-2I - A = \begin{bmatrix} -8 & -3 & 8 \\ 0 & 0 & 0 \\ -1 & 0 & 1 \end{bmatrix}$ gives $x_{1} = x_{3}$ and $x_{2} = 0$, so a basis is $\{(1, 0, 1)\}$.

For $\lambda = 5$: $5I - A = \begin{bmatrix} -1 & -3 & 8 \\ 0 & 7 & 0 \\ -1 & 0 & 8 \end{bmatrix}$ gives $x_{2} = 0$ and $x_{1} = 8x_{3}$, so a basis is $\{(8, 0, 1)\}$.
