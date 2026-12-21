---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 10
question_label: "9.4 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q10.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$$

## Hint

The second row is the negative of the first, so $A$ has rank $1$ and $A^T A = 2\,\mathbf{r}\mathbf{r}^T$ where $\mathbf{r} = (-2,-1,2)$. A rank-one outer product has one nonzero eigenvalue.

## Solution

$$
A^T A = \begin{bmatrix} -2 & 2 \\ -1 & 1 \\ 2 & -2 \end{bmatrix}\begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix} = \begin{bmatrix} 8 & 4 & -8 \\ 4 & 2 & -4 \\ -8 & -4 & 8 \end{bmatrix} = 2\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix}.
$$
The single nonzero eigenvalue is $\lambda_1 = 2\,(4 + 1 + 4) = 18$, and $\lambda_2 = \lambda_3 = 0$. Thus $\sigma_1 = 3\sqrt{2}$ and $\sigma_2 = \sigma_3 = 0$.

Choose
$$
v_1 = \frac{1}{3}\begin{bmatrix} -2 \\ -1 \\ 2 \end{bmatrix}, \quad v_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \quad v_3 = \frac{1}{3\sqrt{2}}\begin{bmatrix} -1 \\ 4 \\ 1 \end{bmatrix},
$$
which are unit eigenvectors of $A^T A$ for $18, 0, 0$ and form an orthonormal set. Then
$$
u_1 = \frac{1}{3\sqrt{2}}Av_1 = \frac{1}{9\sqrt{2}}\begin{bmatrix} 9 \\ -9 \end{bmatrix} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}.
$$
The second left singular vector is chosen orthogonal to $u_1$, for example $u_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}$. Hence
$$
A = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 3\sqrt{2} & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}\begin{bmatrix} -2/3 & 1/\sqrt{2} & -1/(3\sqrt{2}) \\ -1/3 & 0 & 4/(3\sqrt{2}) \\ 2/3 & 1/\sqrt{2} & 1/(3\sqrt{2}) \end{bmatrix}.
$$
