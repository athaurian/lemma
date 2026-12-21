---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, use the following matrices and either the row method or the column method, as appropriate, to find the indicated row or column.
$$A=\begin{bmatrix}3&-2&7\\6&5&4\\0&4&9\end{bmatrix}\quad\text{and}\quad B=\begin{bmatrix}6&-2&4\\0&1&3\\7&7&5\end{bmatrix}$$

8. (a) the first column of $AB$
(b) the third column of $BB$
(c) the second row of $BB$
(d) the first column of $AA$
(e) the third column of $AB$
(f) the first row of $BA$

## Hint

A column of a product is the left factor times that column of the right factor, and a row is that row of the left factor times the right factor.

## Solution

(a) $A\begin{bmatrix}6\\0\\7\end{bmatrix}=\begin{bmatrix}67\\64\\63\end{bmatrix}$

(b) $B\begin{bmatrix}4\\3\\5\end{bmatrix}=\begin{bmatrix}38\\18\\74\end{bmatrix}$

(c) $[0,1,3]B=[21,22,18]$

(d) $A\begin{bmatrix}3\\6\\0\end{bmatrix}=\begin{bmatrix}-3\\48\\24\end{bmatrix}$

(e) $A\begin{bmatrix}4\\3\\5\end{bmatrix}=\begin{bmatrix}41\\59\\57\end{bmatrix}$

(f) $[6,-2,4]A=[6,-6,70]$
