---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q081"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 81
question_label: "5.1 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q081.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, find the eigenvalues and a basis for each eigenspace of the linear operator defined by the stated formula.

[Suggestion: Work with the standard matrix for the operator.]

$$T(x, y, z) = (2x - y - z,\ x - z,\ -x + y + 2z)$$

## Hint

Build the standard matrix from $T(\mathbf{e}_{1})$, $T(\mathbf{e}_{2})$, $T(\mathbf{e}_{3})$, then find its eigenvalues and eigenspaces.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 2 & -1 & -1 \\ 1 & 0 & -1 \\ -1 & 1 & 2 \end{bmatrix},$$

since $T(1,0,0) = (2, 1, -1)$, $T(0,1,0) = (-1, 0, 1)$, and $T(0,0,1) = (-1, -1, 2)$.

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 2 & 1 & 1 \\ -1 & \lambda & 1 \\ 1 & -1 & \lambda - 2 \end{vmatrix}.$$

Expanding along the first row:

$$= (\lambda - 2)\left[\lambda(\lambda - 2) + 1\right] - 1\left[-(\lambda - 2) - 1\right] + 1\left[1 - \lambda\right]$$
$$= (\lambda - 2)(\lambda - 1)^{2} + (\lambda - 1) + (1 - \lambda) = (\lambda - 2)(\lambda - 1)^{2}.$$

The eigenvalues are $\lambda = 1$ (repeated) and $\lambda = 2$.

For $\lambda = 1$: $I - A = \begin{bmatrix} -1 & 1 & 1 \\ -1 & 1 & 1 \\ -1 & 1 & 1 \end{bmatrix}$ gives $-x_{1} + x_{2} + x_{3} = 0$, so a basis is $\{(1, 1, 0), (1, 0, 1)\}$.

For $\lambda = 2$: $2I - A = \begin{bmatrix} 0 & 1 & 1 \\ -1 & 2 & 1 \\ 1 & -1 & 0 \end{bmatrix}$ gives $x_{2} = -x_{3}$ and $x_{1} = -x_{3}$, so a basis is $\{(1, 1, -1)\}$.
