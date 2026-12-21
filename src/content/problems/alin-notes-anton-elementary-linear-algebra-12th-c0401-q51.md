---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 51
question_label: "7.1 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q51.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 419 / book p. 405)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 1–4, determine whether the matrix is orthogonal, and if so find its inverse.

2. a. $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ b. $\begin{bmatrix} 1/\sqrt{5} & 2/\sqrt{5} \\ 2/\sqrt{5} & 1/\sqrt{5} \end{bmatrix}$

## Hint

Test each matrix with $A^TA = I$. The identity matrix passes, while a matrix whose columns are not orthonormal fails.

## Solution

**a.** $A = I_2$ satisfies $A^TA = I$, so $A$ is orthogonal and $A^{-1} = A = I_2$.

**b.** For $B = \begin{bmatrix} 1/\sqrt{5} & 2/\sqrt{5} \\ 2/\sqrt{5} & 1/\sqrt{5} \end{bmatrix}$,
$$B^TB = \begin{bmatrix} 1 & 4/5 \\ 4/5 & 1 \end{bmatrix} \neq I,$$
so $B$ is not orthogonal. Its columns are unit vectors, but they are not orthogonal to each other.
