---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q87.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

48. Show that the matrix
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$$
satisfies the equation
$$A^2-(a+d)A+(ad-bc)I=0$$

## Hint

Compute $A^2$ and compare entries with $(a+d)A$.

## Solution

$A^2=\begin{bmatrix}a^2+bc&ab+bd\\ac+cd&bc+d^2\end{bmatrix}$ and $(a+d)A=\begin{bmatrix}a^2+ad&ab+bd\\ac+cd&ad+d^2\end{bmatrix}$. Thus
$$A^2-(a+d)A+(ad-bc)I=\begin{bmatrix}bc-ad&0\\0&bc-ad\end{bmatrix}+(ad-bc)I=\begin{bmatrix}0&0\\0&0\end{bmatrix}.$$
This is the $2\times2$ Cayley-Hamilton theorem: $A$ satisfies its characteristic equation $\lambda^2-(a+d)\lambda+(ad-bc)=0$.
