---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, let
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix},\quad B=\begin{bmatrix}0&1\\0&0\end{bmatrix},\quad C=\begin{bmatrix}0&0\\1&0\end{bmatrix}.$$

24. Find all values of $a$, $b$, $c$, and $d$ (if any) for which the matrices $A$ and $C$ commute.

## Hint

Compute $AC$ and $CA$ and equate corresponding entries.

## Solution

$AC=\begin{bmatrix}b&0\\d&0\end{bmatrix}$ and $CA=\begin{bmatrix}0&0\\a&b\end{bmatrix}$.

Equating entries gives $b=0$ and $a=d$. Thus $A$ and $C$ commute exactly when $a=d$ and $b=0$, with $c$ arbitrary:
$$A=\begin{bmatrix}a&0\\c&a\end{bmatrix}.$$
