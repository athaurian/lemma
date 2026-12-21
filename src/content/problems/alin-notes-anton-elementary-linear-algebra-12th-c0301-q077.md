---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q077"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 77
question_label: "5.1 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q077.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–12, find the characteristic equation, the eigenvalues, and bases for the eigenspaces of the matrix.

$$A = \begin{bmatrix} 1 & -3 & 3 \\ 3 & -5 & 3 \\ 6 & -6 & 4 \end{bmatrix}$$

## Hint

Expand $\det(\lambda I - A)$, factor the cubic, then find the null space of $\lambda I - A$ for each eigenvalue.

## Solution

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & 3 & -3 \\ -3 & \lambda + 5 & -3 \\ -6 & 6 & \lambda - 4 \end{vmatrix}.$$

Expanding along the first row:

$$\det(\lambda I - A) = (\lambda - 1)\left[(\lambda + 5)(\lambda - 4) + 18\right] - 3\left[-3(\lambda - 4) - 18\right] - 3\left[-18 + 6(\lambda + 5)\right].$$

Simplifying each bracket:

$$= (\lambda - 1)(\lambda^{2} + \lambda - 2) - 3(-3\lambda - 6) - 3(6\lambda + 12)$$
$$= (\lambda^{3} - 3\lambda + 2) + (9\lambda + 18) - (18\lambda + 36) = \lambda^{3} - 12\lambda - 16.$$

Since $\lambda = 4$ is a root ($64 - 48 - 16 = 0$),

$$\lambda^{3} - 12\lambda - 16 = (\lambda - 4)(\lambda^{2} + 4\lambda + 4) = (\lambda - 4)(\lambda + 2)^{2}.$$

The characteristic equation is $(\lambda - 4)(\lambda + 2)^{2} = 0$, so the eigenvalues are $\lambda = 4$ and $\lambda = -2$.

For $\lambda = 4$: $4I - A = \begin{bmatrix} 3 & 3 & -3 \\ -3 & 9 & -3 \\ -6 & 6 & 0 \end{bmatrix}$ gives $x_{1} = x_{2}$ and $x_{3} = 2x_{1}$, so a basis is $\{(1, 1, 2)\}$.

For $\lambda = -2$: $-2I - A = \begin{bmatrix} -3 & 3 & -3 \\ -3 & 3 & -3 \\ -6 & 6 & -6 \end{bmatrix}$ gives $x_{1} - x_{2} + x_{3} = 0$, so a basis is $\{(1, 1, 0), (-1, 0, 1)\}$.
