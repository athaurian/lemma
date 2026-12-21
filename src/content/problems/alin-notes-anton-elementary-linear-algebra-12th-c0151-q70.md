---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q70.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

27. By examining the determinant of the coefficient matrix, show that the following system has a nontrivial solution if and only if $\alpha = \beta$.

$$x + y + \alpha z = 0, \qquad x + y + \beta z = 0, \qquad \alpha x + \beta y + z = 0$$

## Hint

A homogeneous square system has a nontrivial solution exactly when its coefficient matrix has determinant zero.

## Solution

The coefficient matrix is

$$A = \begin{bmatrix} 1 & 1 & \alpha \\ 1 & 1 & \beta \\ \alpha & \beta & 1 \end{bmatrix}.$$

Expanding along the first row,

$$\det(A) = 1(1 - \beta^2) - 1(1 - \alpha\beta) + \alpha(\beta - \alpha) = 1 - \beta^2 - 1 + \alpha\beta + \alpha\beta - \alpha^2 = -(\alpha - \beta)^2.$$

The system has a nontrivial solution exactly when $\det(A) = 0$, that is, exactly when $\alpha = \beta$.
