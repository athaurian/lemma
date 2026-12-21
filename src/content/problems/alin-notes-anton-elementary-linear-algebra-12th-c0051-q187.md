---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q187.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–24, find the diagonal entries of $AB$ by inspection.

24. $A=\begin{bmatrix}4&0&0\\-2&0&0\\-3&0&7\end{bmatrix}$, $B=\begin{bmatrix}6&0&0\\1&5&0\\3&2&6\end{bmatrix}$

## Hint

For two triangular matrices of the same type, the diagonal entries of the product are the products of the corresponding diagonal entries.

## Solution

Both $A$ and $B$ are lower triangular, so $AB$ is lower triangular and its diagonal entries are the products of the diagonal entries of $A$ and $B$:

$$(AB)_{11}=4\cdot6=24,\qquad (AB)_{22}=0\cdot5=0,\qquad (AB)_{33}=7\cdot6=42$$

The diagonal entries are $24$, $0$ and $42$.
