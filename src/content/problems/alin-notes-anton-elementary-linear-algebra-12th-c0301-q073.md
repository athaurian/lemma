---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q073"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 73
question_label: "5.1 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q073.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

$$A = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 0 & 0 \\ -2 & 0 & 4 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ along the second row or column, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & 0 & 2 \\ 0 & \lambda & 0 \\ 2 & 0 & \lambda - 4 \end{vmatrix}.$$

Expanding along the second row:

$$\det(\lambda I - A) = \lambda\begin{vmatrix} \lambda - 1 & 2 \\ 2 & \lambda - 4 \end{vmatrix} = \lambda\left[(\lambda - 1)(\lambda - 4) - 4\right] = \lambda(\lambda^{2} - 5\lambda) = \lambda^{2}(\lambda - 5).$$

The characteristic equation is $\lambda^{2}(\lambda - 5) = 0$, so the eigenvalues are $\lambda = 0$ and $\lambda = 5$.

For $\lambda = 0$: $0I - A = -A = \begin{bmatrix} -1 & 0 & 2 \\ 0 & 0 & 0 \\ 2 & 0 & -4 \end{bmatrix}$ gives $x_{1} = 2x_{3}$ with $x_{2}$ free, so a basis is $\{(2, 0, 1), (0, 1, 0)\}$.

For $\lambda = 5$: $5I - A = \begin{bmatrix} 4 & 0 & 2 \\ 0 & 5 & 0 \\ 2 & 0 & 1 \end{bmatrix}$ gives $x_{2} = 0$ and $2x_{1} + x_{3} = 0$, so a basis is $\{(1, 0, -2)\}$.
