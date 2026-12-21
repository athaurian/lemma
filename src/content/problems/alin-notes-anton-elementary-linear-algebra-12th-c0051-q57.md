---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q57.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.

18. $A^{-1}=\begin{bmatrix}2&-1\\3&5\end{bmatrix}$

## Hint

$A$ is the inverse of the given matrix.

## Solution

$\det\begin{bmatrix}2&-1\\3&5\end{bmatrix}=10+3=13$, so
$$A=\frac{1}{13}\begin{bmatrix}5&1\\-3&2\end{bmatrix}=\begin{bmatrix}\frac{5}{13}&\frac{1}{13}\\-\frac{3}{13}&\frac{2}{13}\end{bmatrix}.$$
