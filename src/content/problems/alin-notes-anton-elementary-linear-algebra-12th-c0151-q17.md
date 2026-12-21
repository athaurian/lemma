---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

17. $A = \begin{bmatrix} 1 & 2 & 4 \\ 3 & 1 & 6 \\ k & 3 & 2 \end{bmatrix}$

## Hint

Expand the determinant along the first row and factor the resulting polynomial in $k$.

## Solution

$$\det(A) = 1\begin{vmatrix} 1 & 6 \\ 3 & 2 \end{vmatrix} - 2\begin{vmatrix} 3 & 6 \\ k & 2 \end{vmatrix} + 4\begin{vmatrix} 3 & 1 \\ k & 3 \end{vmatrix} = (2 - 18) - 2(6 - 6k) + 4(9 - k).$$

Simplifying,

$$\det(A) = -16 - 12 + 12k + 36 - 4k = 8k + 8 = 8(k + 1).$$

Thus $A$ is invertible for $k \neq -1$.
