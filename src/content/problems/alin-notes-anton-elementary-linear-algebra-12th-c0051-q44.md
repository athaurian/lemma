---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q44.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, use Theorem 1.4.5 to compute the inverse of the matrix.

5. $A=\begin{bmatrix}2&-3\\4&4\end{bmatrix}$

## Hint

For a $2\times2$ matrix, $\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$.

## Solution

$\det(A)=2\cdot4-(-3)\cdot4=8+12=20$, so
$$A^{-1}=\frac{1}{20}\begin{bmatrix}4&3\\-4&2\end{bmatrix}=\begin{bmatrix}\frac15&\frac{3}{20}\\-\frac15&\frac{1}{10}\end{bmatrix}.$$
