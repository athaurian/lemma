---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q072"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 72
question_label: "5.1 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q072.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

$$A = \begin{bmatrix} 4 & 0 & 1 \\ -2 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ along the row or column with the most zeros, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & 0 & -1 \\ 2 & \lambda - 1 & 0 \\ 2 & 0 & \lambda - 1 \end{vmatrix}.$$

Expanding along the first row:

$$\det(\lambda I - A) = (\lambda - 4)(\lambda - 1)^{2} - 1\cdot\begin{vmatrix} 2 & \lambda - 1 \\ 2 & 0 \end{vmatrix} = (\lambda - 4)(\lambda - 1)^{2} + 2(\lambda - 1).$$

Factoring,

$$(\lambda - 1)\left[(\lambda - 4)(\lambda - 1) + 2\right] = (\lambda - 1)(\lambda^{2} - 5\lambda + 6) = (\lambda - 1)(\lambda - 2)(\lambda - 3).$$

The characteristic equation is $(\lambda - 1)(\lambda - 2)(\lambda - 3) = 0$, so the eigenvalues are $1$, $2$, and $3$.

For $\lambda = 1$: $I - A = \begin{bmatrix} -3 & 0 & -1 \\ 2 & 0 & 0 \\ 2 & 0 & 0 \end{bmatrix}$ gives $x_{1} = x_{3} = 0$, so a basis is $\{(0, 1, 0)\}$.

For $\lambda = 2$: $2I - A = \begin{bmatrix} -2 & 0 & -1 \\ 2 & 1 & 0 \\ 2 & 0 & 1 \end{bmatrix}$ gives $x_{3} = -2x_{1}$ and $x_{2} = -2x_{1}$, so a basis is $\{(-1, 2, 2)\}$.

For $\lambda = 3$: $3I - A = \begin{bmatrix} -1 & 0 & -1 \\ 2 & 2 & 0 \\ 2 & 0 & 2 \end{bmatrix}$ gives $x_{1} = -x_{3}$ and $x_{2} = -x_{1} = x_{3}$, so a basis is $\{(-1, 1, 1)\}$.
