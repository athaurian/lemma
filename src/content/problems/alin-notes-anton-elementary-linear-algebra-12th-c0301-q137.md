---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 137
question_label: "5.2 Exercise 31"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q137.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 30–33, find the standard matrix $A$ for the given linear operator, and determine whether that matrix is diagonalizable. If diagonalizable, find a matrix $P$ that diagonalizes $A$.

$$T(x_1, x_2) = (-x_2, -x_1)$$

## Hint

Build $A$ from $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$, then note that the characteristic polynomial is $\lambda^2 - 1$.

## Solution

The standard matrix is

$$A = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix},$$

since $T(\mathbf{e}_1) = (0, -1)$ and $T(\mathbf{e}_2) = (-1, 0)$.

The characteristic polynomial is

$$\det(A - \lambda I) = \begin{vmatrix} -\lambda & -1 \\ -1 & -\lambda \end{vmatrix} = \lambda^2 - 1 = (\lambda - 1)(\lambda + 1),$$

so the eigenvalues are $\lambda_1 = 1$ and $\lambda_2 = -1$, both simple. Hence $A$ is diagonalizable.

Eigenvectors:

- $\lambda_1 = 1$: $(A - I)\mathbf{x} = \begin{bmatrix} -1 & -1 \\ -1 & -1 \end{bmatrix}\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_1 = (1, -1)$.
- $\lambda_2 = -1$: $(A + I)\mathbf{x} = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}\mathbf{x} = \mathbf{0}$ gives $\mathbf{x}_2 = (1, 1)$.

Therefore

$$P = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}, \qquad P^{-1}AP = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$
