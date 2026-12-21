---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 176
question_label: "7.4 Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q176.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

20. Suppose that the Hessian matrix of a certain quadratic form $f(x, y)$ is
$$H = \begin{bmatrix} 2 & 4 \\ 4 & 2 \end{bmatrix}.$$
What can you say about the location and classification of the critical points of $f$?

## Hint

Compute the eigenvalues of $H$. The determinant decides whether the critical point is unique, and the signs of the eigenvalues classify it.

## Solution

The eigenvalues of
$$H = \begin{bmatrix} 2 & 4 \\ 4 & 2 \end{bmatrix}$$
are $6$ and $-2$, since the trace is $4$ and the determinant is $2 \cdot 2 - 4 \cdot 4 = -12$.

Because $\det H = -12 \neq 0$, the Hessian is nonsingular, so the gradient equation $\nabla f = \mathbf{0}$ has exactly one solution. Thus $f$ has a single critical point, and its exact location depends on the linear terms of $f$, which are not given.

At that critical point the Hessian has one positive and one negative eigenvalue, so it is indefinite. The critical point is therefore a saddle point.
