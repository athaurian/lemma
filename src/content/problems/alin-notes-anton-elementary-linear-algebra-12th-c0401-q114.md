---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 114
question_label: "7.2 Technology Exercise T1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q114.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If your technology utility has an orthogonal diagonalization capability, use it to confirm the final result obtained in Example 1.

## Hint

Apply the utility to the matrix of Example 1, $A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}$, and compare the eigenvalues and orthonormal eigenvectors with the printed result.

## Solution

Example 1 orthogonally diagonalizes
$$A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}.$$
An orthogonal diagonalization utility returns the eigenvalues $2$, $2$, and $8$, with orthonormal eigenvectors
$$\mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{v}_2 = \frac{1}{\sqrt{6}}\begin{bmatrix} -1 \\ -1 \\ 2 \end{bmatrix}, \qquad \mathbf{v}_3 = \frac{1}{\sqrt{3}}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}.$$
These agree with Example 1 up to the signs of the columns, and
$$P^TAP = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 8 \end{bmatrix},$$
which confirms the final result of Example 1.
