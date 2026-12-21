---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, find the values of $k$ for which the matrix $A$ is invertible.

16. $A = \begin{bmatrix} k & 2 \\ 2 & k \end{bmatrix}$

## Hint

Set the determinant equal to zero and solve for $k$.

## Solution

$$\det(A) = k^2 - 4 = (k - 2)(k + 2).$$

Thus $A$ is invertible for $k \neq 2$ and $k \neq -2$.
