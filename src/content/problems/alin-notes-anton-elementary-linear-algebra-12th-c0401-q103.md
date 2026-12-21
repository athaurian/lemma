---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q103"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 103
question_label: "7.2 Exercise 22"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q103.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assuming that $b \neq 0$, find a matrix that orthogonally diagonalizes

$$\begin{bmatrix} a & b \\ b & a \end{bmatrix}.$$

## Hint

Write the matrix as $aI + bK$ with $K = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. The eigenvectors of $K$ are independent of $a$ and $b$.

## Solution

Let $K = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, so that $A = aI + bK$. The matrix $K$ is symmetric with eigenvalues $1$ (eigenvector $\frac{1}{\sqrt{2}}(1,1)^T$) and $-1$ (eigenvector $\frac{1}{\sqrt{2}}(1,-1)^T$).

Hence $A$ has eigenvalues $a + b$ and $a - b$, with the same eigenvectors. Therefore
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} a + b & 0 \\ 0 & a - b \end{bmatrix}.$$
