---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, use the inversion algorithm to find the inverse of the matrix (if the inverse exists).

16. $\begin{bmatrix}1&0&0&0\\1&3&0&0\\1&3&5&0\\1&3&5&7\end{bmatrix}$

## Hint

The matrix is lower triangular with nonzero diagonal, so solve $L\mathbf{x}=\mathbf{e}_j$ for each column.

## Solution

$A$ is lower triangular with diagonal entries $1,3,5,7$, so it is invertible and its inverse is lower triangular. Solving $A\mathbf{x}=\mathbf{e}_j$ by forward substitution for $j=1,2,3,4$ gives
$$A^{-1}=\begin{bmatrix}1&0&0&0\\-\frac13&\frac13&0&0\\0&-\frac15&\frac15&0\\0&0&-\frac17&\frac17\end{bmatrix}.$$
