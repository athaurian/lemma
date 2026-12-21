---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 28
question_label: "9.5 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q28.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a reduced singular value expansion of $A$.

6. The matrix $A$ in Exercise 2.

## Hint

Use the reduced SVD from Exercise 2 and write $A$ as a sum of rank-one terms $\sigma_i\mathbf{u}_i\mathbf{v}_i^T$.

## Solution

For $A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$ Exercise 2 gave
$$
A = \mathbf{u}_1\sigma_1\mathbf{v}_1^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}\begin{bmatrix} 3\sqrt{2} \end{bmatrix}\frac{1}{3}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix}.
$$
Since $3\sqrt{2}/(\sqrt{2}\cdot 3) = 1$, this simplifies to the single rank-one term
$$
A = 3\sqrt{2}\left(\frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}\right)\left(\frac{1}{3}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix}\right)
= \begin{bmatrix} 1 \\ -1 \end{bmatrix}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix}
= \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}.
$$
