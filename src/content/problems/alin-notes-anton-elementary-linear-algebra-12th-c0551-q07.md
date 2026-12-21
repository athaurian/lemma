---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 9.4 (Singular Value Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0551"
question_number: 7
question_label: "9.4 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–12, find a singular value decomposition of $A$.

$$A = \begin{bmatrix} 4 & 6 \\ 0 & 4 \end{bmatrix}$$

## Hint

Find the eigenvalues and unit eigenvectors of $A^T A$. The positive eigenvalues give the singular values, and $u_i = Av_i/\sigma_i$ gives the left singular vectors.

## Solution

$$
A^T A = \begin{bmatrix} 4 & 0 \\ 6 & 4 \end{bmatrix}\begin{bmatrix} 4 & 6 \\ 0 & 4 \end{bmatrix} = \begin{bmatrix} 16 & 24 \\ 24 & 52 \end{bmatrix}.
$$
Its characteristic polynomial is
$$
\det(\lambda I - A^T A) = \lambda^2 - 68\lambda + 256 = (\lambda - 64)(\lambda - 4),
$$
so the eigenvalues are $\lambda_1 = 64$ and $\lambda_2 = 4$, and the singular values are $\sigma_1 = 8$ and $\sigma_2 = 2$.

For $\lambda_1 = 64$: $(16 - 64)x + 24y = 0$ gives $y = 2x$, so $v_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}\Big/\sqrt{5} = \begin{bmatrix} \sqrt{5}/5 \\ 2\sqrt{5}/5 \end{bmatrix}$.

For $\lambda_2 = 4$: $(16 - 4)x + 24y = 0$ gives $x = -2y$, so $v_2 = \begin{bmatrix} -2 \\ 1 \end{bmatrix}\Big/\sqrt{5} = \begin{bmatrix} -2\sqrt{5}/5 \\ \sqrt{5}/5 \end{bmatrix}$.

Then
$$
u_1 = \frac{1}{8}Av_1 = \frac{1}{8\sqrt{5}}\begin{bmatrix} 4 + 12 \\ 8 \end{bmatrix} = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad
u_2 = \frac{1}{2}Av_2 = \frac{1}{2\sqrt{5}}\begin{bmatrix} -8 + 6 \\ 4 \end{bmatrix} = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \end{bmatrix}.
$$
Hence one singular value decomposition is
$$
A = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} 8 & 0 \\ 0 & 2 \end{bmatrix}\frac{1}{\sqrt{5}}\begin{bmatrix} 1 & 2 \\ -2 & 1 \end{bmatrix}.
$$
