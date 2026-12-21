---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.2 (Orthogonal Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 86
question_label: "7.2 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q86.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 429 / book p. 415)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–6, find the characteristic equation of the given symmetric matrix, and then by inspection determine the dimensions of the eigenspaces.

$$\begin{bmatrix} 4 & 4 & 0 & 0 \\ 4 & 4 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

## Hint

The matrix is a block diagonal matrix with a $2 \times 2$ block of all $4$'s in the top-left corner and a zero block elsewhere.

## Solution

The matrix is block diagonal with blocks $B = \begin{bmatrix} 4 & 4 \\ 4 & 4 \end{bmatrix}$ and the $2 \times 2$ zero matrix. The block $B$ has rank $1$, trace $8$, and characteristic polynomial $\lambda(\lambda - 8)$, so its eigenvalues are $0$ and $8$. The zero block contributes the eigenvalue $0$ twice more.

Hence the eigenvalues are $8$ (once) and $0$ (three times), with characteristic equation
$$\det(\lambda I - A) = \lambda^3(\lambda - 8) = 0.$$
The eigenspace dimensions are $\dim E_8 = 1$ and $\dim E_0 = 3$.
