---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 9
question_label: "9.4 Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q09.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} -2 & 2 \\ -1 & 1 \end{bmatrix}$$

## Hint

The second row is a multiple of the first, so $A$ has rank $1$ and $A^T A$ has a single nonzero eigenvalue. Complete the left singular vectors to an orthonormal basis.

## Solution

$$
A^T A = \begin{bmatrix} -2 & -1 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} -2 & 2 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & -5 \\ -5 & 5 \end{bmatrix}.
$$
Its eigenvalues are $\lambda_1 = 10$ and $\lambda_2 = 0$, with unit eigenvectors
$$
v_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}, \quad v_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad V = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}.
$$
Thus $\sigma_1 = \sqrt{10}$ and $\sigma_2 = 0$, and
$$
u_1 = \frac{1}{\sqrt{10}}Av_1 = \frac{1}{\sqrt{20}}\begin{bmatrix} 4 \\ 2 \end{bmatrix} = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}.
$$
Since $\sigma_2 = 0$, choose $u_2$ orthogonal to $u_1$, for example $u_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ -2 \end{bmatrix}$. Then
$$
A = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} \sqrt{10} & 0 \\ 0 & 0 \end{bmatrix}\frac{1}{\sqrt{2}}\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}.
$$
