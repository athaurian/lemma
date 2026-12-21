---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 87
question_label: "7.2 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q87.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

$$\begin{bmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & 0 & 0 \\ 0 & 0 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{bmatrix}$$

## Hint

The matrix is block diagonal with two copies of the same $2 \times 2$ block, so its characteristic polynomial is the square of that block's characteristic polynomial.

## Solution

Let $B = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$. Then $A$ is block diagonal with two copies of $B$, so
$$\det(\lambda I - A) = \det(\lambda I - B)^2.$$
Now $\det(\lambda I - B) = (\lambda - 2)^2 - 1 = (\lambda - 1)(\lambda - 3)$, hence
$$\det(\lambda I - A) = (\lambda - 1)^2(\lambda - 3)^2 = 0.$$
The eigenvalues are $1$ and $3$, each with multiplicity $2$, so $\dim E_1 = 2$ and $\dim E_3 = 2$.
