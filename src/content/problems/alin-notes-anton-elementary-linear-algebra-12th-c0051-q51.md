---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q51.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$A=\begin{bmatrix}2&-3\\4&4\end{bmatrix},\quad B=\begin{bmatrix}3&1\\5&2\end{bmatrix},\quad C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$$

12. $(A^{-1})^{-1}=A$

## Hint

The inverse of the inverse returns the original matrix.

## Solution

$A^{-1}=\begin{bmatrix}\frac15&\frac{3}{20}\\-\frac15&\frac{1}{10}\end{bmatrix}$ has determinant $\frac{1}{50}+\frac{3}{100}=\frac{1}{20}$, so
$$(A^{-1})^{-1}=\frac{1}{1/20}\begin{bmatrix}\frac{1}{10}&-\frac{3}{20}\\\frac15&\frac15\end{bmatrix}=\begin{bmatrix}2&-3\\4&4\end{bmatrix}=A.$$
