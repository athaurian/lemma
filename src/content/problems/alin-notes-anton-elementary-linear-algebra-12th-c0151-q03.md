---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q03.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, verify that $\det(kA) = k^n \det(A)$.

3. $A = \begin{bmatrix} 2 & -1 & 3 \\ 3 & 2 & 1 \\ 1 & 4 & 5 \end{bmatrix}$; $k = -2$

## Hint

Expand $\det(A)$ along the first row, then compare with the determinant of $kA$, where $n = 3$.

## Solution

Expanding along the first row,

$$\det(A) = 2\begin{vmatrix} 2 & 1 \\ 4 & 5 \end{vmatrix} - (-1)\begin{vmatrix} 3 & 1 \\ 1 & 5 \end{vmatrix} + 3\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix} = 2(6) + 1(14) + 3(10) = 56.$$

Each row of $kA$ is $-2$ times the corresponding row of $A$, so

$$\det(kA) = (-2)^3 \det(A) = -8 \cdot 56 = -448.$$

Direct expansion of $kA = \begin{bmatrix} -4 & 2 & -6 \\ -6 & -4 & -2 \\ -2 & -8 & -10 \end{bmatrix}$ gives the same value, so the identity holds.
