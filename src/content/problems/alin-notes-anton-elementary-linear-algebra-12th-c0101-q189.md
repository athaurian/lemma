---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q189.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} 1 & k & k^{2} \\ 1 & k & k^{2} \\ 1 & k & k^{2} \end{bmatrix}$$

## Hint

All three rows are identical.

## Solution

All three rows of $A$ are equal. Subtracting the first row from the second and third rows produces two zero rows, and that row operation does not change the determinant, so $\det(A) = 0$.

Equivalently, expanding along the first row:

$$\begin{aligned} \det(A) &= 1 \begin{vmatrix} k & k^{2} \\ k & k^{2} \end{vmatrix} - k \begin{vmatrix} 1 & k^{2} \\ 1 & k^{2} \end{vmatrix} + k^{2} \begin{vmatrix} 1 & k \\ 1 & k \end{vmatrix} \\ &= 0 - 0 + 0 = 0. \end{aligned}$$
