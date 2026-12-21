---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 101
question_label: "7.2 Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q101.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–20, determine whether there exists a $3 \times 3$ symmetric matrix whose eigenvalues are $\lambda_1 = -1$, $\lambda_2 = 3$, $\lambda_3 = 7$ and for which the corresponding eigenvectors are as stated. If there is such a matrix, find it, and if there is none, explain why not.

$$\mathbf{x}_1 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}, \quad \mathbf{x}_2 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \quad \mathbf{x}_3 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}$$

## Hint

Eigenvectors of a symmetric matrix that belong to distinct eigenvalues are orthogonal. Compute the pairwise dot products first.

## Solution

The vectors $\mathbf{x}_2 = (1,0,0)^T$ and $\mathbf{x}_3 = (1,1,1)^T$ are not orthogonal:
$$\mathbf{x}_2 \cdot \mathbf{x}_3 = 1 \neq 0.$$
By Theorem 7.2.2(b), eigenvectors of a symmetric matrix that correspond to distinct eigenvalues must be orthogonal. Since $\lambda_2 = 3$ and $\lambda_3 = 7$ are distinct, no such symmetric matrix exists.
