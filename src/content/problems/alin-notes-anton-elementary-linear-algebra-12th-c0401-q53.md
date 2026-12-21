---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 53
question_label: "7.1 Exercise 4"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 419 / book p. 405)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 1–4, determine whether the matrix is orthogonal, and if so find its inverse.

4. a. $\begin{bmatrix} 1/2 & 1/2 & 1/2 & 1/2 \\ 1/2 & -5/6 & 1/6 & 1/6 \\ 1/2 & 1/6 & 1/6 & -5/6 \\ 1/2 & 1/6 & -5/6 & 1/6 \end{bmatrix}$ b. $\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1/\sqrt{3} & -1/2 & 0 \\ 0 & 1/\sqrt{3} & 0 & 1 \\ 0 & 1/\sqrt{3} & 1/2 & 0 \end{bmatrix}$

## Hint

Compute $A^TA$ in each part and compare it with the identity. Look carefully at the norms of the columns in part (b).

## Solution

**a.** For the matrix $A$ in part (a), direct computation gives
$$A^TA = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix} = I,$$
so $A$ is orthogonal. The matrix is symmetric, hence $A^{-1} = A^T = A$.

**b.** For $B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1/\sqrt{3} & -1/2 & 0 \\ 0 & 1/\sqrt{3} & 0 & 1 \\ 0 & 1/\sqrt{3} & 1/2 & 0 \end{bmatrix}$ the third column is $(0, -1/2, 0, 1/2)$, whose squared norm is
$$\frac{1}{4} + \frac{1}{4} = \frac{1}{2} \neq 1.$$
So $B^TB \neq I$ and $B$ is not orthogonal.
