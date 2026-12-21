---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q51.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 23–24, the augmented matrix for a linear system is given in which the asterisk represents an unspecified real number. Determine whether the system is consistent, and if so whether the solution is unique. Answer "inconclusive" if there is not enough information to make a decision.

a. $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \end{bmatrix}$

b. $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 0 & 0 \end{bmatrix}$

c. $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \end{bmatrix}$

d. $\begin{bmatrix} 1 & \ast & \ast & \ast \\ 0 & 0 & \ast & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Look for a row of the form $[0\ 0\ 0 \mid c]$ with $c \neq 0$: it settles inconsistency. Otherwise count leading 1's against the number of unknowns.

## Solution

a. Consistent, unique solution: the three leading 1's are in the three coefficient columns, so every unknown is a leading variable.

b. Consistent, infinitely many solutions: the zero row is harmless, but the third unknown is free.

c. Consistent, unique solution: again three leading 1's in the three coefficient columns.

d. Inconsistent: the last row reads $0 = 1$.
