---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 99
question_label: "7.2 Exercise 18"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the spectral decomposition of the matrix.

$$\begin{bmatrix} -2 & 0 & -36 \\ 0 & -3 & 0 \\ -36 & 0 & -23 \end{bmatrix}$$

## Hint

The eigenvalues are $25$, $-50$, and $-3$. Use the orthonormal eigenvectors from the orthogonal diagonalization and form $\sum \lambda_i \mathbf{u}_i \mathbf{u}_i^T$.

## Solution

The eigenvalues are $25$, $-50$, and $-3$, with orthonormal eigenvectors
$$\mathbf{u}_1 = \frac{1}{5}(4,0,-3)^T, \qquad \mathbf{u}_2 = \frac{1}{5}(3,0,4)^T, \qquad \mathbf{u}_3 = (0,1,0)^T.$$
Hence
$$A = 25\mathbf{u}_1\mathbf{u}_1^T - 50\mathbf{u}_2\mathbf{u}_2^T - 3\mathbf{u}_3\mathbf{u}_3^T,$$
that is,
$$A = \begin{bmatrix} 16 & 0 & -12 \\ 0 & 0 & 0 \\ -12 & 0 & 9 \end{bmatrix} - 2\begin{bmatrix} 9 & 0 & 12 \\ 0 & 0 & 0 \\ 12 & 0 & 16 \end{bmatrix} - 3\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
