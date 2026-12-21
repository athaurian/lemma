---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 93
question_label: "7.2 Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q93.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

## Hint

The rows are all multiples of $(1,1,0)$, so the rank is $1$ and $0$ is an eigenvalue with eigenspace of dimension $2$. The trace gives the remaining eigenvalue.

## Solution

The rows of $A$ are $(1,1,0)$, $(1,1,0)$, and $(0,0,0)$, so the rank is $1$ and the nullity is $3 - 1 = 2$. Hence $0$ is an eigenvalue with $\dim E_0 = 2$.

The trace is $1 + 1 + 0 = 2$, so the remaining eigenvalue is $2$, with eigenvector $(1,1,0)^T$.

For $\lambda = 0$: orthonormal basis $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1,0)^T$ and $\mathbf{u}_3 = (0,0,1)^T$.

For $\lambda = 2$: $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1,0)^T$.

Hence
$$P = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} & 0 \\ 1/\sqrt{2} & -1/\sqrt{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
