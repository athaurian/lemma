---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 11
question_label: "9.4 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{bmatrix}$$

## Hint

$A^T A$ is already diagonal here, so the right singular vectors are the standard basis vectors. Compute $u_i = Av_i/\sigma_i$ and extend to an orthonormal basis of $\mathbb{R}^3$.

## Solution

$$
A^T A = \begin{bmatrix} 1 & 1 & -1 \\ 0 & 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 3 & 0 \\ 0 & 2 \end{bmatrix}.
$$
The eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = 2$, with unit eigenvectors $v_1 = \mathbf{e}_1$ and $v_2 = \mathbf{e}_2$, so $V = I$ and $\sigma_1 = \sqrt{3}$, $\sigma_2 = \sqrt{2}$. Then
$$
u_1 = \frac{1}{\sqrt{3}}A\mathbf{e}_1 = \frac{1}{\sqrt{3}}\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix}, \quad
u_2 = \frac{1}{\sqrt{2}}A\mathbf{e}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}.
$$
Extend to an orthonormal basis of $\mathbb{R}^3$ by taking the cross product
$$
u_3 = u_1 \times u_2 = \frac{1}{\sqrt{6}}\begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}.
$$
Thus
$$
A = \begin{bmatrix} 1/\sqrt{3} & 0 & 2/\sqrt{6} \\ 1/\sqrt{3} & 1/\sqrt{2} & -1/\sqrt{6} \\ -1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \end{bmatrix}\begin{bmatrix} \sqrt{3} & 0 \\ 0 & \sqrt{2} \\ 0 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.
$$
