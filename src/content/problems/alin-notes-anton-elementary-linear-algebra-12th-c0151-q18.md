---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

18. $A = \begin{bmatrix} 1 & 2 & 0 \\ k & 1 & k \\ 0 & 2 & 1 \end{bmatrix}$

## Hint

Expand along the first row, which contains a zero.

## Solution

$$\det(A) = 1\begin{vmatrix} 1 & k \\ 2 & 1 \end{vmatrix} - 2\begin{vmatrix} k & k \\ 0 & 1 \end{vmatrix} + 0 = (1 - 2k) - 2k = 1 - 4k.$$

Thus $A$ is invertible for $k \neq \frac{1}{4}$.
