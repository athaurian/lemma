---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q73.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

30. Use determinants to show that for all real values of $\lambda$, the only solution of

$$x - 2y = \lambda x, \qquad x - y = \lambda y$$

is $x = 0$, $y = 0$.

## Hint

Rewrite the system as $(1 - \lambda)x - 2y = 0$ and $x - (1 + \lambda)y = 0$, then show the coefficient determinant is never zero.

## Solution

The system is

$$\begin{bmatrix} 1 - \lambda & -2 \\ 1 & -1 - \lambda \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

The determinant of the coefficient matrix is

$$(1 - \lambda)(-1 - \lambda) - (-2)(1) = (\lambda^2 - 1) + 2 = \lambda^2 + 1.$$

For every real $\lambda$, $\lambda^2 + 1 \geq 1 > 0$, so the coefficient matrix is invertible and the homogeneous system has only the trivial solution $x = 0$, $y = 0$.
