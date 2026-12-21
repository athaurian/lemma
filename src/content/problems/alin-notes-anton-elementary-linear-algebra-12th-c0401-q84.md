---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 84
question_label: "7.2 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q84.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

$$\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

## Hint

Every row is the same, so the rank is $1$ and $0$ is an eigenvalue with eigenspace of dimension $2$. The trace gives the remaining eigenvalue.

## Solution

The matrix $J$ of all ones has rank $1$, so its null space has dimension $3 - 1 = 2$ and $0$ is an eigenvalue with $\dim E_0 = 2$. The trace is $1 + 1 + 1 = 3$, which is the sum of the eigenvalues, so the remaining eigenvalue is $3$. The vector $(1,1,1)^T$ is an eigenvector for $\lambda = 3$, hence $\dim E_3 = 1$.

The characteristic equation is
$$\det(\lambda I - J) = \lambda^2(\lambda - 3) = 0.$$
