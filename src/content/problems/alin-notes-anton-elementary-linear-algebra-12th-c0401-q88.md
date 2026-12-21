---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 88
question_label: "7.2 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q88.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–14, find a matrix $P$ that orthogonally diagonalizes $A$, and determine $P^{-1}AP$.

$$A = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$$

## Hint

Find the eigenvalues and a unit eigenvector for each eigenspace. Because $A$ is symmetric, the two eigenspaces are automatically orthogonal.

## Solution

$$\det(\lambda I - A) = (\lambda - 3)^2 - 1 = (\lambda - 4)(\lambda - 2),$$
so the eigenvalues are $\lambda = 4$ and $\lambda = 2$.

For $\lambda = 4$, the equation $(A - 4I)\mathbf{x} = 0$ gives $-x + y = 0$, so $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1)^T$.

For $\lambda = 2$, the equation $(A - 2I)\mathbf{x} = 0$ gives $x + y = 0$, so $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1)^T$.

These unit eigenvectors are orthogonal, hence
$$P = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}, \qquad P^{-1}AP = P^TAP = \begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}.$$
