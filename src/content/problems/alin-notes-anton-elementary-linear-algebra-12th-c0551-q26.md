---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 26
question_label: "9.5 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q26.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find a reduced singular value decomposition of $A$. [Note: Each matrix appears in Exercise Set 9.4, where you were asked to find its (unreduced) singular value decomposition.]

$$A = \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}$$

## Hint

The matrix has rank $2$, so all nonzero singular values are kept. Delete the zero row of $\Sigma$ and the corresponding left singular vector from the full SVD.

## Solution

This is the matrix of Exercise 12 in Exercise Set 9.4, where we found $\sigma_1 = 8$, $\sigma_2 = 2$ and
$$
\mathbf{u}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 0 \\ 1 \end{bmatrix}, \quad
\mathbf{u}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}, \quad
\mathbf{u}_3 = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \quad
V = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}.
$$
Since $\operatorname{rank}(A) = 2$, the reduced decomposition drops $\mathbf{u}_3$ and the zero row of $\Sigma$:
$$
A = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ 0 & 0 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} 8 & 0 \\ 0 & 2 \end{bmatrix}\frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix}.
$$
