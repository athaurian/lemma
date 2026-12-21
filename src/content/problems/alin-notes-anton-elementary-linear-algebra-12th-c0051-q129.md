---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q129.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, show that the matrices $A$ and $B$ are row equivalent by finding a sequence of elementary row operations that produces $B$ from $A$, and then use that result to find a matrix $C$ such that $CA=B$.

28. $A=\begin{bmatrix}2&1&0\\-1&1&0\\3&0&-1\end{bmatrix}$, $B=\begin{bmatrix}6&9&4\\-5&-1&0\\-1&-2&-1\end{bmatrix}$

## Hint

Track the row operations as elementary matrices and multiply them in order.

## Solution

Starting from $A$:
1. $R_2\leftarrow R_2-2R_1$.
2. $R_3\leftarrow R_3-2R_1$.
3. $R_1\leftarrow R_1-4R_3$.

The result is $B$, since its rows are $9R_1-4R_3$, $R_2-2R_1$, and $R_3-2R_1$, which are exactly the rows of $B$. The corresponding elementary matrices are
$$E_1=\begin{bmatrix}1&0&0\\-2&1&0\\0&0&1\end{bmatrix},\quad E_2=\begin{bmatrix}1&0&0\\0&1&0\\-2&0&1\end{bmatrix},\quad E_3=\begin{bmatrix}1&0&-4\\0&1&0\\0&0&1\end{bmatrix},$$
so
$$C=E_3E_2E_1=\begin{bmatrix}9&0&-4\\-2&1&0\\-2&0&1\end{bmatrix}$$
satisfies $CA=B$.
