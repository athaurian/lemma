---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 124
question_label: "7.3 Exercise 8"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q124.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–8, find an orthogonal change of variables that eliminates the cross product terms in the quadratic form $Q$, and express $Q$ in terms of the new variables.

8. $Q = 2x_1^2 + 5x_2^2 + 5x_3^2 + 4x_1x_2 - 4x_1x_3 - 8x_2x_3$

## Hint

The eigenvalue $1$ is repeated here, so choose an orthonormal basis inside its eigenspace with Gram–Schmidt before assembling $P$.

## Solution

The symmetric matrix of $Q$ is
$$A = \begin{bmatrix} 2 & 2 & -2 \\ 2 & 5 & -4 \\ -2 & -4 & 5 \end{bmatrix}.$$
Its characteristic polynomial is $-(\lambda - 1)^2(\lambda - 10)$, so the eigenvalues are $10$, $1$, and $1$. An eigenvector for $10$ is $(-1, -2, 2)$, of length $3$. The eigenspace for $\lambda = 1$ is the plane $x_1 + 2x_2 - 2x_3 = 0$. Applying Gram–Schmidt to $(2, -1, 0)$ and $(2, 0, 1)$ gives the orthonormal pair
$$\frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ -1 \\ 0 \end{bmatrix}, \qquad \frac{1}{3\sqrt{5}}\begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix}.$$
With these three vectors as the columns of $P$ and $x = Py$, $P$ is orthogonal and
$$Q = 10y_1^2 + y_2^2 + y_3^2.$$
