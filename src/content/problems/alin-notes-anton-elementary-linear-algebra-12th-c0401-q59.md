---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 59
question_label: "7.1 Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. Are the standard matrices for the orthogonal projections in Tables 3 and 4 of Section 1.8 orthogonal?

## Hint

A projection $P$ onto a proper subspace satisfies $P^2 = P = P^T$. Compare $P^TP$ with $I$, and notice that $P$ is singular.

## Solution

No. A projection matrix $P$ onto a proper subspace satisfies $P^2 = P$ and $P^T = P$, so
$$P^TP = P^2 = P \neq I.$$
For instance, the projection of $\mathbb{R}^2$ onto the $x$-axis has matrix $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, whose second column is zero.

Also $\det P = 0$ for such a projection, while every orthogonal matrix is invertible. The only projection that is an orthogonal matrix is $P = I$, the projection onto the whole space.
