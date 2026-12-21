---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q19.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrix products.

19. $A=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}$, $B=\begin{bmatrix}1&2\\3&4\\5&6\end{bmatrix}$

## Hint

The expansion has one term per column of $A$, and each term is a column times a row.

## Solution

$$AB=\begin{bmatrix}1\\4\end{bmatrix}\begin{bmatrix}1&2\end{bmatrix}+\begin{bmatrix}2\\5\end{bmatrix}\begin{bmatrix}3&4\end{bmatrix}+\begin{bmatrix}3\\6\end{bmatrix}\begin{bmatrix}5&6\end{bmatrix}$$

That is, $AB=\begin{bmatrix}1&2\\4&8\end{bmatrix}+\begin{bmatrix}6&8\\15&20\end{bmatrix}+\begin{bmatrix}15&18\\30&36\end{bmatrix}=\begin{bmatrix}22&28\\49&64\end{bmatrix}$.
