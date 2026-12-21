---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 97
question_label: "7.2 Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q97.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the spectral decomposition of the matrix.

$$\begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$$

## Hint

Find an orthonormal eigenbasis and expand $A = \lambda_1 \mathbf{u}_1 \mathbf{u}_1^T + \lambda_2 \mathbf{u}_2 \mathbf{u}_2^T$.

## Solution

The eigenvalues are $7$ and $2$, with orthonormal eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt{5}}(2,-1)^T$ and $\mathbf{u}_2 = \frac{1}{\sqrt{5}}(1,2)^T$. Hence
$$A = 7\mathbf{u}_1\mathbf{u}_1^T + 2\mathbf{u}_2\mathbf{u}_2^T = 7\begin{bmatrix} 4/5 & -2/5 \\ -2/5 & 1/5 \end{bmatrix} + 2\begin{bmatrix} 1/5 & 2/5 \\ 2/5 & 4/5 \end{bmatrix}.$$
