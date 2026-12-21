---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 94
question_label: "7.2 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q94.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} -7 & 24 & 0 & 0 \\ 24 & 7 & 0 & 0 \\ 0 & 0 & -7 & 24 \\ 0 & 0 & 24 & 7 \end{bmatrix}$$

## Hint

The matrix is block diagonal with two copies of $B = \begin{bmatrix} -7 & 24 \\ 24 & 7 \end{bmatrix}$. Orthogonally diagonalize $B$ once and repeat the same $2 \times 2$ block.

## Solution

For $B = \begin{bmatrix} -7 & 24 \\ 24 & 7 \end{bmatrix}$, the trace is $0$ and the determinant is $-49 - 576 = -625$, so the eigenvalues are $\pm 25$.

For $\lambda = 25$: $-32x + 24y = 0$ gives $4x = 3y$, so $\mathbf{v}_1 = \frac{1}{5}(3,4)^T$.

For $\lambda = -25$: $18x + 24y = 0$ gives $3x + 4y = 0$, so $\mathbf{v}_2 = \frac{1}{5}(4,-3)^T$.

Since $A$ is block diagonal with two copies of $B$, the eigenvalues are $25$ and $-25$, each twice. With $Q = \frac{1}{5}\begin{bmatrix} 3 & 4 \\ 4 & -3 \end{bmatrix}$,
$$P = \begin{bmatrix} Q & 0 \\ 0 & Q \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 25 & 0 & 0 & 0 \\ 0 & -25 & 0 & 0 \\ 0 & 0 & 25 & 0 \\ 0 & 0 & 0 & -25 \end{bmatrix}.$$
