---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 8
question_label: "9.4 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} 3 & 3 \\ 3 & 3 \end{bmatrix}$$

## Hint

$A$ has rank $1$, so $A^T A$ has one positive eigenvalue and one zero eigenvalue. The left singular vector for the zero singular value is chosen to complete the orthonormal basis.

## Solution

$$
A^T A = \begin{bmatrix} 3 & 3 \\ 3 & 3 \end{bmatrix}\begin{bmatrix} 3 & 3 \\ 3 & 3 \end{bmatrix} = \begin{bmatrix} 18 & 18 \\ 18 & 18 \end{bmatrix}.
$$
This matrix has eigenvalues $\lambda_1 = 36$ (eigenvector $(1,1)$) and $\lambda_2 = 0$ (eigenvector $(-1,1)$). Normalizing,
$$
v_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad v_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}, \quad V = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}.
$$
The singular values are $\sigma_1 = 6$ and $\sigma_2 = 0$. For the nonzero singular value,
$$
u_1 = \frac{1}{6}Av_1 = \frac{1}{6\sqrt{2}}\begin{bmatrix} 6 \\ 6 \end{bmatrix} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}.
$$
Since $\sigma_2 = 0$, the second left singular vector is not determined by $Av_2/\sigma_2$ (indeed $Av_2 = \mathbf{0}$). Choose $u_2$ to be a unit vector orthogonal to $u_1$, for example $u_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}$. Thus
$$
A = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 6 & 0 \\ 0 & 0 \end{bmatrix}\frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.
$$
