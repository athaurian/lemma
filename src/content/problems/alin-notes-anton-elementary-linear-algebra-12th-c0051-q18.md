---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q18.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrix products.

18. $A=\begin{bmatrix}0&-2\\4&-3\end{bmatrix}$, $B=\begin{bmatrix}1&4&1\\-3&0&2\end{bmatrix}$

## Hint

Sum the outer products of the columns of $A$ with the matching rows of $B$.

## Solution

$$AB=\begin{bmatrix}0\\4\end{bmatrix}\begin{bmatrix}1&4&1\end{bmatrix}+\begin{bmatrix}-2\\-3\end{bmatrix}\begin{bmatrix}-3&0&2\end{bmatrix}$$

That is, $AB=\begin{bmatrix}0&0&0\\4&16&4\end{bmatrix}+\begin{bmatrix}6&0&-4\\9&0&-6\end{bmatrix}=\begin{bmatrix}6&0&-4\\13&16&-2\end{bmatrix}$.
