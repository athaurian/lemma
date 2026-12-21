---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q186.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–24, find the diagonal entries of $AB$ by inspection.

23. $A=\begin{bmatrix}3&2&6\\0&1&-2\\0&0&-1\end{bmatrix}$, $B=\begin{bmatrix}-1&2&7\\0&5&3\\0&0&6\end{bmatrix}$

## Hint

For two triangular matrices of the same type, the diagonal entries of the product are the products of the corresponding diagonal entries.

## Solution

Both $A$ and $B$ are upper triangular, so $AB$ is upper triangular and its diagonal entries are the products of the diagonal entries of $A$ and $B$:

$$(AB)_{11}=3\cdot(-1)=-3,\qquad (AB)_{22}=1\cdot5=5,\qquad (AB)_{33}=(-1)\cdot6=-6$$

The diagonal entries are $-3$, $5$ and $-6$.
