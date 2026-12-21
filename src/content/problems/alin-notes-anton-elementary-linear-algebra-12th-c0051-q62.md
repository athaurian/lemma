---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, let
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix},\quad B=\begin{bmatrix}0&1\\0&0\end{bmatrix},\quad C=\begin{bmatrix}0&0\\1&0\end{bmatrix}.$$

23. Find all values of $a$, $b$, $c$, and $d$ (if any) for which the matrices $A$ and $B$ commute.

## Hint

Compute $AB$ and $BA$ and equate corresponding entries.

## Solution

$AB=\begin{bmatrix}0&a\\0&c\end{bmatrix}$ and $BA=\begin{bmatrix}c&d\\0&0\end{bmatrix}$.

Equating entries gives $c=0$, $a=d$, and $c=0$. Thus $A$ and $B$ commute exactly when $a=d$ and $c=0$, with $b$ arbitrary:
$$A=\begin{bmatrix}a&b\\0&a\end{bmatrix}.$$
