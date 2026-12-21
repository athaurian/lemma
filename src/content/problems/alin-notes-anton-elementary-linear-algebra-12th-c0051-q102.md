---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, determine whether the given matrix is elementary.

1. (a) $\begin{bmatrix}1&0\\-5&1\end{bmatrix}$
(b) $\begin{bmatrix}-5&1\\1&0\end{bmatrix}$
(c) $\begin{bmatrix}1&1&0\\0&0&1\\0&0&0\end{bmatrix}$
(d) $\begin{bmatrix}2&0&0&2\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}$

## Hint

A matrix is elementary when a single row operation on an identity matrix produces it. Elementary matrices are always invertible.

## Solution

(a) Elementary: add $-5$ times row 1 of $I_2$ to row 2.

(b) Not elementary: no single row operation on $I_2$ gives these two rows (the first row $-5,1$ is not a row of $I_2$ up to scaling by one operation alone while the second row becomes $1,0$).

(c) Not elementary: it has a zero row, while every elementary matrix is invertible.

(d) Not elementary: it differs from $I_4$ in two ways at once, the first row is scaled by $2$ and has a $2$ in the fourth position, which requires more than one row operation.
