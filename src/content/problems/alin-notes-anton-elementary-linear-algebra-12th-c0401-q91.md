---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 91
question_label: "7.2 Exercise 10"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q91.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} 6 & -2 \\ -2 & 3 \end{bmatrix}$$

## Hint

The characteristic polynomial is $\lambda^2 - 9\lambda + 14$. Normalize one eigenvector for each eigenvalue.

## Solution

$$\det(\lambda I - A) = (\lambda - 6)(\lambda - 3) - 4 = \lambda^2 - 9\lambda + 14 = (\lambda - 7)(\lambda - 2),$$
so the eigenvalues are $\lambda = 7$ and $\lambda = 2$.

For $\lambda = 7$: $-x - 2y = 0$, so $\mathbf{u}_1 = \frac{1}{\sqrt{5}}(-2,1)^T$.

For $\lambda = 2$: $4x - 2y = 0$, so $\mathbf{u}_2 = \frac{1}{\sqrt{5}}(1,2)^T$.

These unit eigenvectors are orthogonal, hence
$$P = \frac{1}{\sqrt{5}}\begin{bmatrix} -2 & 1 \\ 1 & 2 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 7 & 0 \\ 0 & 2 \end{bmatrix}.$$
