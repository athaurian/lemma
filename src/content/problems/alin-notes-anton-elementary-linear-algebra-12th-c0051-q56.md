---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.

17. $(I+2A)^{-1}=\begin{bmatrix}-1&2\\4&5\end{bmatrix}$

## Hint

Invert the given matrix, then subtract $I$ and divide by 2.

## Solution

$\det\begin{bmatrix}-1&2\\4&5\end{bmatrix}=-5-8=-13$, so its inverse is $-\frac{1}{13}\begin{bmatrix}5&-2\\-4&-1\end{bmatrix}=\begin{bmatrix}-\frac{5}{13}&\frac{2}{13}\\\frac{4}{13}&\frac{1}{13}\end{bmatrix}$. Thus
$$I+2A=\begin{bmatrix}-\frac{5}{13}&\frac{2}{13}\\\frac{4}{13}&\frac{1}{13}\end{bmatrix},\quad 2A=\begin{bmatrix}-\frac{18}{13}&\frac{2}{13}\\\frac{4}{13}&-\frac{12}{13}\end{bmatrix},\quad A=\begin{bmatrix}-\frac{9}{13}&\frac{1}{13}\\\frac{2}{13}&-\frac{6}{13}\end{bmatrix}.$$
