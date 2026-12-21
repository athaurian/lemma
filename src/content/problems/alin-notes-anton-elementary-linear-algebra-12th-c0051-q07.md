---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, use the following matrices and either the row method or the column method, as appropriate, to find the indicated row or column.
$$A=\begin{bmatrix}3&-2&7\\6&5&4\\0&4&9\end{bmatrix}\quad\text{and}\quad B=\begin{bmatrix}6&-2&4\\0&1&3\\7&7&5\end{bmatrix}$$

7. (a) the first row of $AB$
(b) the third row of $AB$
(c) the second column of $AB$
(d) the first column of $BA$
(e) the third row of $AA$
(f) the third column of $AA$

## Hint

A row of $AB$ is that row of $A$ times $B$, and a column of $AB$ is $A$ times that column of $B$.

## Solution

(a) $[3,-2,7]B=[67,41,41]$

(b) $[0,4,9]B=[63,67,57]$

(c) $A\begin{bmatrix}-2\\1\\7\end{bmatrix}=\begin{bmatrix}41\\21\\67\end{bmatrix}$

(d) $B\begin{bmatrix}3\\6\\0\end{bmatrix}=\begin{bmatrix}6\\6\\63\end{bmatrix}$

(e) $[0,4,9]A=[24,56,97]$

(f) $A\begin{bmatrix}7\\4\\9\end{bmatrix}=\begin{bmatrix}76\\98\\97\end{bmatrix}$
