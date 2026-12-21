---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q98"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 98
question_label: "7.2 Exercise 17"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q98.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, find the spectral decomposition of the matrix.

$$\begin{bmatrix} -3 & 1 & 2 \\ 1 & -3 & 2 \\ 2 & 2 & 0 \end{bmatrix}$$

## Hint

The characteristic polynomial is $(\lambda - 2)(\lambda + 4)^2$. Apply Gram–Schmidt to a basis of the two-dimensional eigenspace for $\lambda = -4$.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda - 2)(\lambda + 4)^2,$$
so the eigenvalues are $2$ and $-4$ (twice).

For $\lambda = 2$: $A - 2I = \begin{bmatrix} -5 & 1 & 2 \\ 1 & -5 & 2 \\ 2 & 2 & -2 \end{bmatrix}$ gives $\mathbf{u}_1 = \frac{1}{\sqrt{6}}(1,1,2)^T$.

For $\lambda = -4$: a basis of the eigenspace is $(1,-1,0)^T$ and $(2,0,-1)^T$. Applying Gram–Schmidt and normalizing gives
$$\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1,0)^T, \qquad \mathbf{u}_3 = \frac{1}{\sqrt{3}}(1,1,-1)^T.$$

Hence
$$A = 2\mathbf{u}_1\mathbf{u}_1^T - 4\mathbf{u}_2\mathbf{u}_2^T - 4\mathbf{u}_3\mathbf{u}_3^T,$$
that is,
$$A = \frac{1}{3}\begin{bmatrix} 1 & 1 & 2 \\ 1 & 1 & 2 \\ 2 & 2 & 4 \end{bmatrix} - 2\begin{bmatrix} 1 & -1 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix} - \frac{4}{3}\begin{bmatrix} 1 & 1 & -1 \\ 1 & 1 & -1 \\ -1 & -1 & 1 \end{bmatrix}.$$
