---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q46.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, use Theorem 1.4.5 to compute the inverse of the matrix.

7. $C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$

## Hint

A diagonal matrix with nonzero diagonal entries is inverted entry by entry.

## Solution

$\det(C)=6$, so
$$C^{-1}=\frac{1}{6}\begin{bmatrix}3&0\\0&2\end{bmatrix}=\begin{bmatrix}\frac12&0\\0&\frac13\end{bmatrix}.$$
