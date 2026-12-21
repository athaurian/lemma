---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q188.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25–26, find all values of the unknown constant(s) for which $A$ is symmetric.

25. $A=\begin{bmatrix}4&-3\\a+5&-1\end{bmatrix}$

## Hint

A square matrix is symmetric when every entry equals its mirror image across the main diagonal, that is $a_{ij}=a_{ji}$.

## Solution

Symmetry requires the $(1,2)$ and $(2,1)$ entries to be equal:

$$-3=a+5$$

so $a=-8$. With $a=-8$ the matrix is $\begin{bmatrix}4&-3\\-3&-1\end{bmatrix}$, which is symmetric.
