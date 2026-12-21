---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q080"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 80
question_label: "5.1 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q080.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 313 / book p. 299)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, find the eigenvalues and a basis for each eigenspace of the linear operator defined by the stated formula.

[Suggestion: Work with the standard matrix for the operator.]

$$T(x, y) = (x + 4y,\ 2x + 3y)$$

## Hint

The standard matrix has columns $T(\mathbf{e}_{1})$ and $T(\mathbf{e}_{2})$. Then find its eigenvalues and eigenspaces.

## Solution

Since $T(1, 0) = (1, 2)$ and $T(0, 1) = (4, 3)$, the standard matrix is

$$A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}.$$

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -4 \\ -2 & \lambda - 3 \end{vmatrix} = (\lambda - 1)(\lambda - 3) - 8 = \lambda^{2} - 4\lambda - 5 = (\lambda - 5)(\lambda + 1).$$

The eigenvalues are $\lambda = 5$ and $\lambda = -1$.

For $\lambda = 5$: $5I - A = \begin{bmatrix} 4 & -4 \\ -2 & 2 \end{bmatrix}$ gives $x_{1} = x_{2}$, so a basis for the eigenspace is $\{(1, 1)\}$.

For $\lambda = -1$: $-I - A = \begin{bmatrix} -2 & -4 \\ -2 & -4 \end{bmatrix}$ gives $x_{1} + 2x_{2} = 0$, so a basis for the eigenspace is $\{(-2, 1)\}$.
