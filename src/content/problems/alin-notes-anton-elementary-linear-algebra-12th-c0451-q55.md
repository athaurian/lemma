---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 55
question_label: "Supplementary Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Express each quadratic form in the matrix notation $\mathbf{x}^{T}A\mathbf{x}$.

a. $-4x_1^{2} + 16x_2^{2} - 15x_1x_2$

b. $9x_1^{2} - x_2^{2} + 4x_3^{2} + 6x_1x_2 - 8x_1x_3 + x_2x_3$

## Hint

The coefficient of $x_ix_j$ with $i \neq j$ is split evenly between the $(i,j)$ and $(j,i)$ entries of the symmetric matrix $A$, and the coefficient of $x_i^{2}$ goes on the diagonal.

## Solution

**a.**
$$-4x_1^{2} + 16x_2^{2} - 15x_1x_2 = \begin{bmatrix} x_1 & x_2 \end{bmatrix}\begin{bmatrix} -4 & -\frac{15}{2} \\[2pt] -\frac{15}{2} & 16 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}.$$

**b.**
$$9x_1^{2} - x_2^{2} + 4x_3^{2} + 6x_1x_2 - 8x_1x_3 + x_2x_3 = \begin{bmatrix} x_1 & x_2 & x_3 \end{bmatrix}\begin{bmatrix} 9 & 3 & -4 \\ 3 & -1 & \frac{1}{2} \\ -4 & \frac{1}{2} & 4 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}.$$
