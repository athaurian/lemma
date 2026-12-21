---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0551-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 9 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch9supp"
question_number: 43
question_label: "11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0551-q43.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 558 / book p. 544)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the reduced singular value decomposition of the matrix $A$ whose singular value decomposition is
$$
A = \begin{bmatrix} 1/2 & 1/2 & 1/2 & 1/2 \\ 1/2 & -1/2 & -1/2 & 1/2 \\ 1/2 & -1/2 & 1/2 & -1/2 \\ 1/2 & 1/2 & -1/2 & -1/2 \end{bmatrix}
\begin{bmatrix} 24 & 0 & 0 \\ 0 & 12 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}
\begin{bmatrix} 2/3 & -1/3 & 2/3 \\ 2/3 & 2/3 & -1/3 \\ -1/3 & 2/3 & 2/3 \end{bmatrix}.
$$

## Hint

The reduced SVD deletes the zero rows and columns of $\Sigma$ together with the corresponding columns of $U$ and rows of $V^T$. Only the nonzero singular values survive.

## Solution

The nonzero singular values are $24$ and $12$, so the rank is $k = 2$. Delete the last two rows of $\Sigma$ (and the corresponding columns of $U$), and keep the first two rows of $V^T$:
$$
U_1 = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \\ 1/2 & -1/2 \\ 1/2 & 1/2 \end{bmatrix}, \qquad
\Sigma_1 = \begin{bmatrix} 24 & 0 \\ 0 & 12 \end{bmatrix}, \qquad
V_1^T = \begin{bmatrix} 2/3 & -1/3 & 2/3 \\ 2/3 & 2/3 & -1/3 \end{bmatrix}.
$$
Thus
$$
A = U_1\Sigma_1V_1^T = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \\ 1/2 & -1/2 \\ 1/2 & 1/2 \end{bmatrix}\begin{bmatrix} 24 & 0 \\ 0 & 12 \end{bmatrix}\begin{bmatrix} 2/3 & -1/3 & 2/3 \\ 2/3 & 2/3 & -1/3 \end{bmatrix}.
$$
