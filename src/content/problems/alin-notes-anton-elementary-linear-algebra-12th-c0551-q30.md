---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 30
question_label: "9.5 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a reduced singular value expansion of $A$.

8. The matrix $A$ in Exercise 4.

## Hint

Both singular values are positive. Multiply the reduced SVD from Exercise 4 out as a sum of rank-one outer products.

## Solution

For $A = \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}$ Exercise 4 gave
$$
A = \mathbf{u}_1\sigma_1\mathbf{v}_1^T + \mathbf{u}_2\sigma_2\mathbf{v}_2^T
$$
with $\sigma_1 = 8$, $\sigma_2 = 2$,
$$
\mathbf{u}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 0 \\ 1 \end{bmatrix}, \quad \mathbf{v}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad
\mathbf{u}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \end{bmatrix}.
$$
Thus
$$
A = 8\left(\frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 0 \\ 1 \end{bmatrix}\right)\left(\frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \end{bmatrix}\right) +
2\left(\frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}\right)\left(\frac{1}{\sqrt{5}}\begin{bmatrix} -1 & 2 \end{bmatrix}\right)
$$
$$
= \frac{8}{5}\begin{bmatrix} 4 & 2 \\ 0 & 0 \\ 2 & 1 \end{bmatrix} + \frac{2}{5}\begin{bmatrix} -1 & 2 \\ 0 & 0 \\ 2 & -4 \end{bmatrix}
= \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}.
$$
