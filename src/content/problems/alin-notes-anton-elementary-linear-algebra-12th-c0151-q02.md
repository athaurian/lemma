---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, verify that $\det(kA) = k^n \det(A)$.

2. $A = \begin{bmatrix} 2 & 2 \\ 5 & -2 \end{bmatrix}$; $k = -4$

## Hint

Compute $\det(A)$ and $\det(kA)$ separately, and remember that $A$ is $2 \times 2$ here, so $n = 2$.

## Solution

$\det(A) = (2)(-2) - (2)(5) = -4 - 10 = -14$.

$kA = -4\begin{bmatrix} 2 & 2 \\ 5 & -2 \end{bmatrix} = \begin{bmatrix} -8 & -8 \\ -20 & 8 \end{bmatrix}$, so

$$\det(kA) = (-8)(8) - (-8)(-20) = -64 - 160 = -224.$$

On the other side, $k^n \det(A) = (-4)^2 (-14) = 16(-14) = -224$. Both sides agree.
