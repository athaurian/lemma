---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q076"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 76
question_label: "5.1 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q076.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

$$A = \begin{bmatrix} 4 & 0 & -1 \\ 0 & 3 & 0 \\ 1 & 0 & 2 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$ along the second row, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & 0 & 1 \\ 0 & \lambda - 3 & 0 \\ -1 & 0 & \lambda - 2 \end{vmatrix}.$$

Expanding along the second row:

$$\det(\lambda I - A) = (\lambda - 3)\begin{vmatrix} \lambda - 4 & 1 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda - 3)\left[(\lambda - 4)(\lambda - 2) + 1\right] = (\lambda - 3)(\lambda^{2} - 6\lambda + 9) = (\lambda - 3)^{3}.$$

The characteristic equation is $(\lambda - 3)^{3} = 0$, so $\lambda = 3$ is the only eigenvalue.

For $\lambda = 3$: $3I - A = \begin{bmatrix} -1 & 0 & 1 \\ 0 & 0 & 0 \\ -1 & 0 & 1 \end{bmatrix}$ gives $x_{1} = x_{3}$ with $x_{2}$ free, so a basis is $\{(1, 0, 1), (0, 1, 0)\}$.
