---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q01.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, verify that $\det(kA) = k^n \det(A)$.

1. $A = \begin{bmatrix} -1 & 2 \\ 3 & 4 \end{bmatrix}$; $k = 2$

## Hint

Compute $\det(A)$ and $\det(kA)$ separately, and remember that $A$ is $2 \times 2$ here, so $n = 2$.

## Solution

$\det(A) = (-1)(4) - (2)(3) = -4 - 6 = -10$.

$kA = 2\begin{bmatrix} -1 & 2 \\ 3 & 4 \end{bmatrix} = \begin{bmatrix} -2 & 4 \\ 6 & 8 \end{bmatrix}$, so

$$\det(kA) = (-2)(8) - (4)(6) = -16 - 24 = -40.$$

On the other side, $k^n \det(A) = 2^2 (-10) = -40$. Both sides are $-40$, so the identity holds.
