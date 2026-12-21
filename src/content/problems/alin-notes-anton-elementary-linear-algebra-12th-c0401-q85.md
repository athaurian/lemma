---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 85
question_label: "7.2 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q85.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

$$\begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}$$

## Hint

Write the matrix as $2I$ plus twice the all-ones matrix, then read the eigenvalues from the eigenvalues $0$ and $3$ of the all-ones matrix.

## Solution

Let $J$ be the $3 \times 3$ matrix of all ones. Then $A = 2I + 2J$. The eigenvalues of $J$ are $3$ (once, with eigenvector $(1,1,1)^T$) and $0$ (twice, on the orthogonal complement). Hence the eigenvalues of $A$ are
$$\lambda = 2 + 2\cdot 3 = 8 \quad\text{and}\quad \lambda = 2 + 2\cdot 0 = 2 \text{ (twice)}.$$

The characteristic equation is
$$\det(\lambda I - A) = (\lambda - 8)(\lambda - 2)^2 = 0,$$
and the eigenspace dimensions are $\dim E_8 = 1$ and $\dim E_2 = 2$.
