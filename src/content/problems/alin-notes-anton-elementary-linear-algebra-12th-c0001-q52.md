---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q52.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 23–24, the augmented matrix for a linear system is given in which the asterisk represents an unspecified real number. Determine whether the system is consistent, and if so whether the solution is unique. Answer "inconclusive" if there is not enough information to make a decision.

a. $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & 1 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 0 & 0 & \ast \\ \ast & 1 & 0 & \ast \\ \ast & \ast & 1 & \ast \end{bmatrix}$

c. $\begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 \\ 1 & \ast & \ast & \ast \end{bmatrix}$

d. $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 1 & 0 & 0 & 1 \\ 1 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Check whether the coefficient part can be singular for some choice of the asterisks, and whether two rows can contradict each other in the first column.

## Solution

a. Consistent, unique solution: the coefficient part is triangular with leading 1's in all three columns.

b. Consistent, unique solution: the coefficient matrix is lower triangular with 1's on the diagonal, so it is invertible whatever the asterisks are.

c. Inconsistent: the first row gives $x_1 = 0$ while the second gives $x_1 = 1$.

d. Inconclusive: the last two rows both say $x_1 = 1$, while the first row says $x_1 + \ast x_2 + \ast x_3 = \ast$. If the $x_2$ and $x_3$ coefficients are zero, consistency depends on the constant ($\ast = 1$). Otherwise there are free variables and infinitely many solutions.
