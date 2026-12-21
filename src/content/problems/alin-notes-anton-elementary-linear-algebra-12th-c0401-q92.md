---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 92
question_label: "7.2 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q92.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{bmatrix}$$

## Hint

Write $A = 3I - J$, where $J$ is the all-ones matrix. The eigenvalues of $J$ are $3$ and $0$.

## Solution

Let $J$ be the $3 \times 3$ matrix of all ones. Then $A = 3I - J$. The eigenvalues of $J$ are $3$ (with eigenvector $(1,1,1)^T$) and $0$ (twice). Hence the eigenvalues of $A$ are $0$ (once) and $3$ (twice).

For $\lambda = 0$: $\mathbf{u}_1 = \frac{1}{\sqrt{3}}(1,1,1)^T$.

For $\lambda = 3$: the eigenspace is the orthogonal complement of $(1,1,1)^T$, with orthonormal basis
$$\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1,0)^T, \qquad \mathbf{u}_3 = \frac{1}{\sqrt{6}}(1,1,-2)^T.$$

Hence
$$P = \begin{bmatrix} 1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{3} & -1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{3} & 0 & -2/\sqrt{6} \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix}.$$
