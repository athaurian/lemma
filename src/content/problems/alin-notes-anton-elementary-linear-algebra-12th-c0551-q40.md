---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 40
question_label: "8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q40.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 558 / book p. 544)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find a singular value decomposition of $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$.

## Hint

$A$ has rank $1$, so $A^T A$ has one positive eigenvalue and one zero eigenvalue. Complete the left singular vectors to an orthonormal basis.

## Solution

$$
A^T A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}.
$$
The eigenvalues are $\lambda_1 = 4$ with eigenvector $(1,1)$ and $\lambda_2 = 0$ with eigenvector $(-1,1)$. Normalizing,
$$
\mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}, \quad V = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}.
$$
The singular values are $\sigma_1 = 2$ and $\sigma_2 = 0$, and
$$
\mathbf{u}_1 = \frac{1}{2}A\mathbf{v}_1 = \frac{1}{2\sqrt{2}}\begin{bmatrix} 2 \\ 2 \end{bmatrix} = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}.
$$
Choose $\mathbf{u}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}$ orthogonal to $\mathbf{u}_1$. Thus
$$
A = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}\frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.
$$
