---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q175.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–12, compute the product by inspection.

12. $\begin{bmatrix}-1&0&0\\0&2&0\\0&0&4\end{bmatrix}\begin{bmatrix}3&0&0\\0&5&0\\0&0&7\end{bmatrix}\begin{bmatrix}5&0&0\\0&-2&0\\0&0&3\end{bmatrix}$

## Hint

The product of diagonal matrices is diagonal, with each diagonal entry equal to the product of the corresponding diagonal entries.

## Solution

All three factors are diagonal, so the product is diagonal and its $i$th diagonal entry is the product of the $i$th diagonal entries of the factors:

$$\operatorname{diag}\left((-1)(3)(5),\ (2)(5)(-2),\ (4)(7)(3)\right)=\operatorname{diag}(-15,-20,84)=\begin{bmatrix}-15&0&0\\0&-20&0\\0&0&84\end{bmatrix}$$
