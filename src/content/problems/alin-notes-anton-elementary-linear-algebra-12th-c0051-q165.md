---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q165.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–2, classify the matrix as upper triangular, lower triangular, or diagonal, and decide by inspection whether the matrix is invertible. Recall that a diagonal matrix is both upper and lower triangular, so there may be more than one answer in some parts.

2. (a) $\begin{bmatrix}4&0\\1&7\end{bmatrix}$ (b) $\begin{bmatrix}0&-3\\0&0\end{bmatrix}$ (c) $\begin{bmatrix}4&0&0\\0&3/5&0\\0&0&-2\end{bmatrix}$ (d) $\begin{bmatrix}3&0&0\\3&1&0\\7&0&0\end{bmatrix}$

## Hint

Read the entries off the main diagonal: a triangular matrix is invertible exactly when none of its diagonal entries is zero.

## Solution

(a) Lower triangular, since every entry above the diagonal is zero. The diagonal entries are $4$ and $7$, both nonzero, so the matrix is invertible.

(b) Upper triangular. Both diagonal entries are $0$, so the matrix is not invertible.

(c) Diagonal, hence both upper and lower triangular. The diagonal entries $4$, $3/5$ and $-2$ are all nonzero, so the matrix is invertible.

(d) Lower triangular. The diagonal entries are $3$, $1$ and $0$. The zero entry makes the matrix not invertible.
