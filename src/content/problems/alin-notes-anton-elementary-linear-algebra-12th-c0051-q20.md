---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q20.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrix products.

20. $A=\begin{bmatrix}0&4&2\\1&-2&5\end{bmatrix}$, $B=\begin{bmatrix}2&-1\\4&0\\1&-1\end{bmatrix}$

## Hint

Each term is the $k$th column of $A$ times the $k$th row of $B$.

## Solution

$$AB=\begin{bmatrix}0\\1\end{bmatrix}\begin{bmatrix}2&-1\end{bmatrix}+\begin{bmatrix}4\\-2\end{bmatrix}\begin{bmatrix}4&0\end{bmatrix}+\begin{bmatrix}2\\5\end{bmatrix}\begin{bmatrix}1&-1\end{bmatrix}$$

That is, $AB=\begin{bmatrix}0&0\\2&-1\end{bmatrix}+\begin{bmatrix}16&0\\-8&0\end{bmatrix}+\begin{bmatrix}2&-2\\5&-5\end{bmatrix}=\begin{bmatrix}18&-2\\-1&-6\end{bmatrix}$.
