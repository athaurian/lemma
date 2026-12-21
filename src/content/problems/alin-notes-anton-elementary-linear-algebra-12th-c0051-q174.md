---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q174.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–12, compute the product by inspection.

11. $\begin{bmatrix}1&0&0\\0&0&0\\0&0&3\end{bmatrix}\begin{bmatrix}2&0&0\\0&5&0\\0&0&0\end{bmatrix}\begin{bmatrix}0&0&0\\0&2&0\\0&0&1\end{bmatrix}$

## Hint

The product of diagonal matrices is diagonal, with each diagonal entry equal to the product of the corresponding diagonal entries.

## Solution

All three factors are diagonal, so the product is diagonal and its $i$th diagonal entry is the product of the $i$th diagonal entries of the factors:

$$\operatorname{diag}\left(1\cdot2\cdot0,\ 0\cdot5\cdot2,\ 3\cdot0\cdot1\right)=\operatorname{diag}(0,0,0)=\begin{bmatrix}0&0&0\\0&0&0\\0&0&0\end{bmatrix}$$

The product is the $3\times3$ zero matrix.
