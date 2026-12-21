---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q111.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, first use Theorem 1.4.5 and then use the inversion algorithm to find $A^{-1}$, if it exists.

10. (a) $A=\begin{bmatrix}1&-5\\3&-16\end{bmatrix}$
(b) $A=\begin{bmatrix}6&4\\-3&-2\end{bmatrix}$

## Hint

Check the determinant before inverting.

## Solution

(a) $\det(A)=-16+15=-1\neq0$, so $A^{-1}=\frac{1}{-1}\begin{bmatrix}-16&5\\-3&1\end{bmatrix}=\begin{bmatrix}16&-5\\3&-1\end{bmatrix}$.

The inversion algorithm gives the same:
$$\left[\begin{array}{cc|cc}1&-5&1&0\\3&-16&0&1\end{array}\right]\to\left[\begin{array}{cc|cc}1&-5&1&0\\0&-1&-3&1\end{array}\right]\to\left[\begin{array}{cc|cc}1&0&16&-5\\0&1&3&-1\end{array}\right].$$

(b) $\det(A)=-12+12=0$, so $A$ has no inverse; the inversion algorithm yields a zero row on the left.
