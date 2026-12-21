---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

13. $A = \begin{bmatrix} 2 & 0 & 0 \\ 8 & 1 & 0 \\ -5 & 3 & 6 \end{bmatrix}$

## Hint

The matrix is lower triangular, so its determinant is the product of the diagonal entries.

## Solution

$A$ is lower triangular, so

$$\det(A) = (2)(1)(6) = 12.$$

Since $\det(A) = 12 \neq 0$, the matrix is invertible.
