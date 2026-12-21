---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 50
question_label: "7.1 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q50.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 419 / book p. 405)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part of Exercises 1–4, determine whether the matrix is orthogonal, and if so find its inverse.

1. a. $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ b. $\begin{bmatrix} 1/\sqrt{2} & -1/\sqrt{2} \\ 1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}$

## Hint

A square matrix is orthogonal when its columns are orthonormal, which happens exactly when $A^TA = I$. In that case the inverse is $A^T$.

## Solution

**a.** For $A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$,
$$A^TA = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I,$$
so $A$ is orthogonal. Since $A$ is symmetric, $A^{-1} = A^T = A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.

**b.** For $B = \begin{bmatrix} 1/\sqrt{2} & -1/\sqrt{2} \\ 1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}$,
$$B^TB = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I,$$
so $B$ is orthogonal and
$$B^{-1} = B^T = \begin{bmatrix} 1/\sqrt{2} & 1/\sqrt{2} \\ -1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}.$$
