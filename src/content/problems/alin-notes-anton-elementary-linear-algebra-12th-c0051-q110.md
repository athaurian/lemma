---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, first use Theorem 1.4.5 and then use the inversion algorithm to find $A^{-1}$, if it exists.

9. (a) $A=\begin{bmatrix}1&4\\2&7\end{bmatrix}$
(b) $A=\begin{bmatrix}2&-4\\-4&8\end{bmatrix}$

## Hint

Compute $ad-bc$ first. If it is zero, stop.

## Solution

(a) $\det(A)=7-8=-1\neq0$, so by Theorem 1.4.5 $A^{-1}=\frac{1}{-1}\begin{bmatrix}7&-4\\-2&1\end{bmatrix}=\begin{bmatrix}-7&4\\2&-1\end{bmatrix}$.

The inversion algorithm agrees:
$$\left[\begin{array}{cc|cc}1&4&1&0\\2&7&0&1\end{array}\right]\to\left[\begin{array}{cc|cc}1&4&1&0\\0&-1&-2&1\end{array}\right]\to\left[\begin{array}{cc|cc}1&0&-7&4\\0&1&2&-1\end{array}\right].$$

(b) $\det(A)=16-16=0$, so $A$ is not invertible; the inversion algorithm produces a zero row on the left side.
