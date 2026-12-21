---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q17.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrix products.

17. $A=\begin{bmatrix}4&-3\\2&-1\end{bmatrix}$, $B=\begin{bmatrix}0&1&2\\-2&3&1\end{bmatrix}$

## Hint

Write $AB=\sum_{k} c_k r_k$, where $c_k$ is the $k$th column of $A$ and $r_k$ the $k$th row of $B$.

## Solution

$$AB=\begin{bmatrix}4\\2\end{bmatrix}\begin{bmatrix}0&1&2\end{bmatrix}+\begin{bmatrix}-3\\-1\end{bmatrix}\begin{bmatrix}-2&3&1\end{bmatrix}$$

That is, $AB=\begin{bmatrix}0&4&8\\0&2&4\end{bmatrix}+\begin{bmatrix}6&-9&-3\\2&-3&-1\end{bmatrix}=\begin{bmatrix}6&-5&5\\2&-1&3\end{bmatrix}$.
