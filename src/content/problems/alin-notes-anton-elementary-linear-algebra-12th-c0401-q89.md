---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 89
question_label: "7.2 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q89.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} 6 & 2\sqrt{3} \\ 2\sqrt{3} & 7 \end{bmatrix}$$

## Hint

The characteristic polynomial is $\lambda^2 - 13\lambda + 30$. The eigenvectors involve $\sqrt{3}$, and their Euclidean norms are $\sqrt{7}$.

## Solution

The trace is $13$ and the determinant is $42 - 12 = 30$, so
$$\det(\lambda I - A) = \lambda^2 - 13\lambda + 30 = (\lambda - 10)(\lambda - 3).$$
The eigenvalues are $\lambda = 10$ and $\lambda = 3$.

For $\lambda = 10$: $-4x + 2\sqrt{3}y = 0$, so $\mathbf{u}_1 = \frac{1}{\sqrt{7}}(\sqrt{3},2)^T$.

For $\lambda = 3$: $3x + 2\sqrt{3}y = 0$, so $\mathbf{u}_2 = \frac{1}{\sqrt{7}}(2,-\sqrt{3})^T$.

The eigenvectors are orthogonal unit vectors, hence
$$P = \frac{1}{\sqrt{7}}\begin{bmatrix} \sqrt{3} & 2 \\ 2 & -\sqrt{3} \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 10 & 0 \\ 0 & 3 \end{bmatrix}.$$
