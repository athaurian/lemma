---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q36.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5–8, solve the system by Gaussian elimination.

$$\begin{aligned} -2b + 3c &= 1 \\ 3a + 6b - 3c &= -2 \\ 6a + 6b + 3c &= 5 \end{aligned}$$

## Hint

The first equation has no $a$, so use it to eliminate $b$ and $c$ from the other two and look for a contradiction.

## Solution

Start from
$$\begin{bmatrix} 0 & -2 & 3 & 1 \\ 3 & 6 & -3 & -2 \\ 6 & 6 & 3 & 5 \end{bmatrix}$$
with columns $a, b, c$ and interchange rows 1 and 2:
$$\begin{bmatrix} 3 & 6 & -3 & -2 \\ 0 & -2 & 3 & 1 \\ 6 & 6 & 3 & 5 \end{bmatrix}.$$
Subtract 2 times row 1 from row 3:
$$\begin{bmatrix} 3 & 6 & -3 & -2 \\ 0 & -2 & 3 & 1 \\ 0 & -6 & 9 & 9 \end{bmatrix}.$$
Subtract 3 times row 2 from row 3:
$$\begin{bmatrix} 3 & 6 & -3 & -2 \\ 0 & -2 & 3 & 1 \\ 0 & 0 & 0 & 6 \end{bmatrix}.$$
The last row says $0 = 6$, so the system is inconsistent and has no solution.
