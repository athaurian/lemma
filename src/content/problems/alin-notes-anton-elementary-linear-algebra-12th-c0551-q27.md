---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.5 (Data Compression Using Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 27
question_label: "9.5 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q27.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 557 / book p. 543)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find a reduced singular value expansion of $A$.

5. The matrix $A$ in Exercise 1.

## Hint

The reduced singular value expansion is $A = \sigma_1\mathbf{u}_1\mathbf{v}_1^T + \cdots + \sigma_k\mathbf{u}_k\mathbf{v}_k^T$, using the reduced SVD from Exercise 1.

## Solution

For $A = \begin{bmatrix} -2 & 2 \\ -1 & 1 \end{bmatrix}$ Exercise 1 gave the reduced SVD
$$
A = \mathbf{u}_1\sigma_1\mathbf{v}_1^T = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}\begin{bmatrix} \sqrt{10} \end{bmatrix}\frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \end{bmatrix}.
$$
Since $\sqrt{10}/(\sqrt{5}\sqrt{2}) = 1$, this is the single-term expansion
$$
A = \sqrt{10}\left(\frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}\right)\left(\frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \end{bmatrix}\right)
= \begin{bmatrix} 2 \\ 1 \end{bmatrix}\begin{bmatrix} -1 & 1 \end{bmatrix} = \begin{bmatrix} -2 & 2 \\ -1 & 1 \end{bmatrix}.
$$
The matrix in the expansion has rank $1$, as expected.
