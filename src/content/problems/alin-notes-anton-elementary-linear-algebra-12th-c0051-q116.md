---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q116.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

15. $\begin{bmatrix}2&6&6\\2&7&6\\2&7&7\end{bmatrix}$

## Hint

Reduce $[A\mid I]$; the determinant is $2$, so the inverse exists with rational entries.

## Solution

Row reducing $[A\mid I]$ gives
$$\left[\begin{array}{ccc|ccc}2&6&6&1&0&0\\2&7&6&0&1&0\\2&7&7&0&0&1\end{array}\right]\to\cdots\to\left[\begin{array}{ccc|ccc}1&0&0&\frac72&0&-3\\0&1&0&-1&1&0\\0&0&1&0&-1&1\end{array}\right],$$
so
$$A^{-1}=\begin{bmatrix}\frac72&0&-3\\-1&1&0\\0&-1&1\end{bmatrix}.$$
