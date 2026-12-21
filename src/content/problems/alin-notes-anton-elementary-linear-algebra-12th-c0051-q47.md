---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q47.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, use Theorem 1.4.5 to compute the inverse of the matrix.

8. $D=\begin{bmatrix}6&4\\-2&-1\end{bmatrix}$

## Hint

Apply the $2\times2$ inverse formula.

## Solution

$\det(D)=6\cdot(-1)-4\cdot(-2)=-6+8=2$, so
$$D^{-1}=\frac{1}{2}\begin{bmatrix}-1&-4\\2&6\end{bmatrix}=\begin{bmatrix}-\frac12&-2\\1&3\end{bmatrix}.$$
