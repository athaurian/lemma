---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 100
question_label: "7.2 Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q100.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, determine whether there exists a $3 \times 3$ symmetric matrix whose eigenvalues are $\lambda_1 = -1$, $\lambda_2 = 3$, $\lambda_3 = 7$ and for which the corresponding eigenvectors are as stated. If there is such a matrix, find it, and if there is none, explain why not.

$$\mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}, \quad \mathbf{x}_2 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad \mathbf{x}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$

## Hint

Eigenvectors of a symmetric matrix that belong to distinct eigenvalues must be orthogonal. Check the three pairwise dot products, and if they vanish, use $A = \sum \lambda_i \mathbf{x}_i \mathbf{x}_i^T / \|\mathbf{x}_i\|^2$.

## Solution

The vectors are mutually orthogonal:
$$\mathbf{x}_1 \cdot \mathbf{x}_2 = 0, \quad \mathbf{x}_1 \cdot \mathbf{x}_3 = 0, \quad \mathbf{x}_2 \cdot \mathbf{x}_3 = 0.$$
Their squared norms are $\|\mathbf{x}_1\|^2 = 2$, $\|\mathbf{x}_2\|^2 = 1$, and $\|\mathbf{x}_3\|^2 = 2$. Hence such a matrix exists:
$$A = \frac{-1}{2}\mathbf{x}_1\mathbf{x}_1^T + 3\mathbf{x}_2\mathbf{x}_2^T + \frac{7}{2}\mathbf{x}_3\mathbf{x}_3^T.$$
Computing the terms,
$$A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & -1/2 & 1/2 \\ 0 & 1/2 & -1/2 \end{bmatrix} + \begin{bmatrix} 3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix} + \begin{bmatrix} 0 & 0 & 0 \\ 0 & 7/2 & 7/2 \\ 0 & 7/2 & 7/2 \end{bmatrix} = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 3 & 4 \\ 0 & 4 & 3 \end{bmatrix}.$$
