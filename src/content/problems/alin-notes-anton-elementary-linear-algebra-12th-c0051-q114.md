---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q114.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

13. $\begin{bmatrix}1&0&1\\0&1&1\\1&1&0\end{bmatrix}$

## Hint

Adjoin $I_3$ and row reduce.

## Solution

The determinant is $-2$, so the matrix is invertible. Reducing $[A\mid I]$:
$$\left[\begin{array}{ccc|ccc}1&0&1&1&0&0\\0&1&1&0&1&0\\1&1&0&0&0&1\end{array}\right]\to\cdots\to\left[\begin{array}{ccc|ccc}1&0&0&\frac12&-\frac12&\frac12\\0&1&0&-\frac12&\frac12&\frac12\\0&0&1&\frac12&\frac12&-\frac12\end{array}\right],$$
so
$$A^{-1}=\frac12\begin{bmatrix}1&-1&1\\-1&1&1\\1&1&-1\end{bmatrix}.$$
