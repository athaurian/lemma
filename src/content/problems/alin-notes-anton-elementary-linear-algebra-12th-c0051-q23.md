---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q23.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, solve the matrix equation for $a$, $b$, $c$, and $d$.

23. $\begin{bmatrix}a&3\\-1&a+b\end{bmatrix}=\begin{bmatrix}4&d-2c\\d+2c&-2\end{bmatrix}$

## Hint

Equate corresponding entries and solve the resulting system.

## Solution

Equating entries: $a=4$, $a+b=-2$, $3=d-2c$, $-1=d+2c$.

From $a=4$ we get $b=-6$. Adding the last two equations gives $2=2d$, so $d=1$, and then $3=1-2c$ gives $c=-1$.

Thus $a=4$, $b=-6$, $c=-1$, $d=1$.
