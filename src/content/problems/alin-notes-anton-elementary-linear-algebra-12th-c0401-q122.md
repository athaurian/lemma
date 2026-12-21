---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 122
question_label: "7.3 Exercise 6"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q122.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

6. $Q = 5x_1^2 + 2x_2^2 + 4x_3^2 + 4x_1x_2$

## Hint

Orthogonally diagonalize the symmetric matrix of $Q$ and use its normalized eigenvectors as the new coordinate directions.

## Solution

The symmetric matrix of $Q$ is
$$A = \begin{bmatrix} 5 & 2 & 0 \\ 2 & 2 & 0 \\ 0 & 0 & 4 \end{bmatrix}.$$
The upper $2 \times 2$ block has characteristic polynomial $(5 - \lambda)(2 - \lambda) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6)$, so the eigenvalues are $1$, $4$, and $6$. Normalized eigenvectors are
$$\frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \\ 0 \end{bmatrix} \text{ for } \lambda = 1, \quad \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \text{ for } \lambda = 4, \quad \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix} \text{ for } \lambda = 6.$$
With these as the columns of $P$ and $x = Py$,
$$Q = y_1^2 + 4y_2^2 + 6y_3^2.$$
