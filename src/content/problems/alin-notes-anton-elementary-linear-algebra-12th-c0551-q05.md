---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 5
question_label: "9.4 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$$

## Hint

Orthogonally diagonalize $A^T A = VDV^T$. The singular values are the square roots of the diagonal entries of $D$, and the left singular vectors are $u_i = Av_i/\sigma_i$ for the nonzero $\sigma_i$.

## Solution

First compute
$$A^T A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 2I.$$
The only eigenvalue is $\lambda_1 = \lambda_2 = 2$, so both singular values equal $\sqrt{2}$. Any orthonormal basis of $\mathbb{R}^2$ can serve as the columns of $V$. Take
$$v_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad v_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad V = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
Then
$$
u_1 = \frac{1}{\sigma_1}Av_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} \sqrt{2}/2 \\ \sqrt{2}/2 \end{bmatrix}, \quad
u_2 = \frac{1}{\sigma_2}Av_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix} = \begin{bmatrix} -\sqrt{2}/2 \\ \sqrt{2}/2 \end{bmatrix}.
$$
Thus one singular value decomposition is
$$A = \begin{bmatrix} \sqrt{2}/2 & -\sqrt{2}/2 \\ \sqrt{2}/2 & \sqrt{2}/2 \end{bmatrix}\begin{bmatrix} \sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
