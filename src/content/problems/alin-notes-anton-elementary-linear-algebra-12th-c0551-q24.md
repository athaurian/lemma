---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 24
question_label: "9.5 Exercise 2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q24.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, find a reduced singular value decomposition of $A$. [Note: Each matrix appears in Exercise Set 9.4, where you were asked to find its (unreduced) singular value decomposition.]

$$A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$$

## Hint

The matrix has rank $1$. Keep the single positive singular value together with its left and right singular vectors.

## Solution

This is the matrix of Exercise 10 in Exercise Set 9.4, where we found
$$
A^T A = \begin{bmatrix} 8 & 4 & -8 \\ 4 & 2 & -4 \\ -8 & -4 & 8 \end{bmatrix} = 2\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix}
$$
with nonzero eigenvalue $18$, singular value $\sigma_1 = 3\sqrt{2}$, and
$$
\mathbf{u}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}, \qquad \mathbf{v}_1 = \frac{1}{3}\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}.
$$
Since $\operatorname{rank}(A) = 1$, the reduced decomposition is
$$
A = \mathbf{u}_1\sigma_1\mathbf{v}_1^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}\begin{bmatrix} 3\sqrt{2} \end{bmatrix}\frac{1}{3}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix}.
$$
