---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 23
question_label: "9.5 Exercise 1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q23.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find a reduced singular value decomposition of $A$. [Note: Each matrix appears in Exercise Set 9.4, where you were asked to find its (unreduced) singular value decomposition.]

$$A = \begin{bmatrix} -2 & 2 \\ -1 & 1 \end{bmatrix}$$

## Hint

A reduced SVD keeps only the nonzero singular values: $A = U_1\Sigma_1V_1^T$, where $U_1$ has the left singular vectors for the positive singular values, $\Sigma_1$ is the invertible diagonal block, and $V_1$ has the corresponding right singular vectors.

## Solution

This is the matrix of Exercise 9 in Exercise Set 9.4, where we found
$$
A^T A = \begin{bmatrix} 5 & -5 \\ -5 & 5 \end{bmatrix}
$$
with eigenvalues $10$ and $0$, the nonzero singular value $\sigma_1 = \sqrt{10}$, and
$$
\mathbf{u}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}.
$$
The rank of $A$ is $1$, so the reduced decomposition drops the zero singular value:
$$
A = \mathbf{u}_1\sigma_1\mathbf{v}_1^T = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}\begin{bmatrix} \sqrt{10} \end{bmatrix}\frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \end{bmatrix}.
$$
