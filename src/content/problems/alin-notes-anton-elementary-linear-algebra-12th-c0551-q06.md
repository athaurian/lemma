---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 6
question_label: "9.4 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q06.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} -3 & 0 \\ 0 & -4 \end{bmatrix}$$

## Hint

$A$ is diagonal, so $A^T A$ is diagonal too. Order the eigenvalues of $A^T A$ in decreasing order, and match each eigenvector with $Av/\sigma$.

## Solution

$$A^T A = \begin{bmatrix} -3 & 0 \\ 0 & -4 \end{bmatrix}\begin{bmatrix} -3 & 0 \\ 0 & -4 \end{bmatrix} = \begin{bmatrix} 9 & 0 \\ 0 & 16 \end{bmatrix}.$$
The eigenvalues in decreasing order are $\lambda_1 = 16$ and $\lambda_2 = 9$, with corresponding unit eigenvectors
$$v_1 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad v_2 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad V = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$
The singular values are $\sigma_1 = 4$ and $\sigma_2 = 3$. Then
$$
u_1 = \frac{1}{\sigma_1}Av_1 = \frac{1}{4}\begin{bmatrix} 0 \\ -4 \end{bmatrix} = \begin{bmatrix} 0 \\ -1 \end{bmatrix}, \quad
u_2 = \frac{1}{\sigma_2}Av_2 = \frac{1}{3}\begin{bmatrix} -3 \\ 0 \end{bmatrix} = \begin{bmatrix} -1 \\ 0 \end{bmatrix},
$$
and these two vectors already form an orthonormal basis of $\mathbb{R}^2$. Hence
$$A = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$
