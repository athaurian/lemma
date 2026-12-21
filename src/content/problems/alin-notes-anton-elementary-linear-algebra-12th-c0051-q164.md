---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q164.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, classify the matrix as upper triangular, lower triangular, or diagonal, and decide by inspection whether the matrix is invertible. Recall that a diagonal matrix is both upper and lower triangular, so there may be more than one answer in some parts.

1. (a) $\begin{bmatrix}2&1\\0&3\end{bmatrix}$ (b) $\begin{bmatrix}0&0\\4&0\end{bmatrix}$ (c) $\begin{bmatrix}-1&0&0\\0&2&0\\0&0&1/5\end{bmatrix}$ (d) $\begin{bmatrix}3&-2&7\\0&0&3\\0&0&8\end{bmatrix}$

## Hint

Read the entries off the main diagonal: a triangular matrix is invertible exactly when none of its diagonal entries is zero.

## Solution

(a) Upper triangular, since every entry below the diagonal is zero (the entry $1$ above the diagonal keeps it from being diagonal). The diagonal entries are $2$ and $3$, both nonzero, so the matrix is invertible.

(b) Lower triangular. Both diagonal entries are $0$, so the matrix is not invertible.

(c) Diagonal, which means it is both upper and lower triangular. The diagonal entries $-1$, $2$ and $1/5$ are all nonzero, so the matrix is invertible.

(d) Upper triangular. The diagonal entries are $3$, $0$ and $8$. The zero entry makes the matrix not invertible.
