---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 4
question_label: "4.4 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the three vectors lie in a plane in $\mathbb{R}^3$.

a. $\mathbf{v}_1 = (2, -2, 0)$, $\mathbf{v}_2 = (6, 1, 4)$, $\mathbf{v}_3 = (2, 0, -4)$

b. $\mathbf{v}_1 = (-6, 7, 2)$, $\mathbf{v}_2 = (3, 2, 4)$, $\mathbf{v}_3 = (4, -1, 2)$

## Hint

Three vectors in $\mathbb{R}^3$ lie in a plane through the origin exactly when they are linearly dependent, that is, when the determinant of the matrix with these columns is zero.

## Solution

**a.** The determinant of the matrix with columns $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ is
$$\det\begin{bmatrix} 2 & 6 & 2 \\ -2 & 1 & 0 \\ 0 & 4 & -4 \end{bmatrix} = -72 \neq 0.$$
The vectors are linearly independent, so they do not lie in a single plane.

**b.** The determinant is
$$\det\begin{bmatrix} -6 & 3 & 4 \\ 7 & 2 & -1 \\ 2 & 4 & 2 \end{bmatrix} = 0.$$
The vectors are linearly dependent, so they lie in a plane.
