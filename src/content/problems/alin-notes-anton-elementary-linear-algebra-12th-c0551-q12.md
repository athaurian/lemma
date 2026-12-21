---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 12
question_label: "9.4 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 554 / book p. 540)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}$$

## Hint

Compute the eigenvalues of $A^T A$ in decreasing order, normalize the eigenvectors, then complete the left singular vectors to an orthonormal basis of $\mathbb{R}^3$.

## Solution

$$
A^T A = \begin{bmatrix} 6 & 0 & 4 \\ 4 & 0 & 0 \end{bmatrix}\begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 52 & 24 \\ 24 & 16 \end{bmatrix}.
$$
The characteristic polynomial is $\lambda^2 - 68\lambda + 256 = (\lambda - 64)(\lambda - 4)$, so $\lambda_1 = 64$ and $\lambda_2 = 4$, giving $\sigma_1 = 8$ and $\sigma_2 = 2$.

For $\lambda_1 = 64$: $-12x + 24y = 0$ gives $x = 2y$, so $v_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}\Big/\sqrt{5}$.

For $\lambda_2 = 4$: $48x + 24y = 0$ gives $y = -2x$, so $v_2 = \begin{bmatrix} -1 \\ 2 \end{bmatrix}\Big/\sqrt{5}$.

Then
$$
u_1 = \frac{1}{8}Av_1 = \frac{1}{8\sqrt{5}}\begin{bmatrix} 16 \\ 0 \\ 8 \end{bmatrix} = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 0 \\ 1 \end{bmatrix}, \quad
u_2 = \frac{1}{2}Av_2 = \frac{1}{2\sqrt{5}}\begin{bmatrix} 2 \\ 0 \\ -4 \end{bmatrix} = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix},
$$
and $u_3 = \mathbf{e}_2$ completes the orthonormal basis. Hence
$$
A = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 & 0 \\ 0 & 0 & \sqrt{5} \\ 1 & -2 & 0 \end{bmatrix}\begin{bmatrix} 8 & 0 \\ 0 & 2 \\ 0 & 0 \end{bmatrix}\frac{1}{\sqrt{5}}\begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}.
$$
