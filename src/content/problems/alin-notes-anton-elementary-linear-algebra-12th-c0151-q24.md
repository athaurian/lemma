---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q24.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 157 / book p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 24-29, solve by Cramer's rule, where it applies.

24. $7x_1 - 2x_2 = 3$ and $3x_1 + x_2 = 5$

## Hint

Write the system as $Ax = b$, then $x_j = \det(A_j)/\det(A)$ where $A_j$ is $A$ with column $j$ replaced by $b$.

## Solution

$A = \begin{bmatrix} 7 & -2 \\ 3 & 1 \end{bmatrix}$ and $b = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$, so $\det(A) = 7 + 6 = 13 \neq 0$.

$$A_1 = \begin{bmatrix} 3 & -2 \\ 5 & 1 \end{bmatrix}, \quad \det(A_1) = 3 + 10 = 13, \qquad A_2 = \begin{bmatrix} 7 & 3 \\ 3 & 5 \end{bmatrix}, \quad \det(A_2) = 35 - 9 = 26.$$

Therefore $x_1 = \frac{13}{13} = 1$ and $x_2 = \frac{26}{13} = 2$.
