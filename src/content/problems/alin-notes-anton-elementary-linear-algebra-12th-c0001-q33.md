---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, solve the system by Gaussian elimination.

$$\begin{aligned} x_1 + x_2 + 2x_3 &= 8 \\ -x_1 - 2x_2 + 3x_3 &= 1 \\ 3x_1 - 7x_2 + 4x_3 &= 10 \end{aligned}$$

## Hint

Reduce the augmented matrix to row echelon form, then back-substitute from the last pivot upward.

## Solution

Start from the augmented matrix
$$\begin{bmatrix} 1 & 1 & 2 & 8 \\ -1 & -2 & 3 & 1 \\ 3 & -7 & 4 & 10 \end{bmatrix}.$$
Add row 1 to row 2 and subtract 3 times row 1 from row 3:
$$\begin{bmatrix} 1 & 1 & 2 & 8 \\ 0 & -1 & 5 & 9 \\ 0 & -10 & -2 & -14 \end{bmatrix}.$$
The last row is 10 times the middle row with the signs changed, so subtract 10 times row 2 from row 3:
$$\begin{bmatrix} 1 & 1 & 2 & 8 \\ 0 & -1 & 5 & 9 \\ 0 & 0 & -52 & -104 \end{bmatrix}.$$
Back-substitution gives $x_3 = 2$, then $-x_2 + 10 = 9$ so $x_2 = 1$, and $x_1 + 1 + 4 = 8$ so $x_1 = 3$.

The unique solution is $(x_1, x_2, x_3) = (3, 1, 2)$.
