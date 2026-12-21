---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q191.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 139)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–26, evaluate $\det(A)$ by a cofactor expansion along a row or column of your choice.

$$A = \begin{bmatrix} 3 & 3 & 0 & 5 \\ 2 & 2 & 0 & -2 \\ 4 & 1 & -3 & 0 \\ 2 & 10 & 3 & 2 \end{bmatrix}$$

## Hint

The third column has two zeros, so expand along it.

## Solution

Expanding along the third column $(0, 0, -3, 3)^{T}$:

$$\det(A) = (-3)\cdot(-1)^{3+3} M_{33} + 3\cdot(-1)^{4+3} M_{43} = -3M_{33} - 3M_{43}.$$

The two $3 \times 3$ minors are

$$\begin{aligned} M_{33} &= \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 2 & 10 & 2 \end{vmatrix} = 3(4+20) - 3(4+4) + 5(20-4) = 72 - 24 + 80 = 128, \\ M_{43} &= \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 4 & 1 & 0 \end{vmatrix} = 3(0+2) - 3(0+8) + 5(2-8) = 6 - 24 - 30 = -48. \end{aligned}$$

Hence

$$\det(A) = -3(128) - 3(-48) = -384 + 144 = -240.$$
