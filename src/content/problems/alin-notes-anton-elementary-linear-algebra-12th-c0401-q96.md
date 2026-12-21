---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 96
question_label: "7.2 Exercise 15"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q96.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the spectral decomposition of the matrix.

$$\begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$$

## Hint

Orthogonally diagonalize the matrix as $A = P D P^T$ and rewrite the product as a sum of rank-one terms $\lambda_i \mathbf{u}_i \mathbf{u}_i^T$.

## Solution

The eigenvalues are $4$ and $2$, with orthonormal eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1)^T$ and $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1)^T$. Hence
$$A = 4\mathbf{u}_1\mathbf{u}_1^T + 2\mathbf{u}_2\mathbf{u}_2^T = 4\begin{bmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{bmatrix} + 2\begin{bmatrix} 1/2 & -1/2 \\ -1/2 & 1/2 \end{bmatrix}.$$
