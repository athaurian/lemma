---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q09.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the given 3-tuple is a solution of the linear system

$$\begin{aligned} 2x_1 - 4x_2 - x_3 &= 1 \\ x_1 - 3x_2 + x_3 &= 1 \\ 3x_1 - 5x_2 - 3x_3 &= 1 \end{aligned}$$

a. $(3, 1, 1)$

b. $(3, -1, 1)$

c. $(13, 5, 2)$

d. $\left(\frac{13}{2}, \frac{5}{2}, 2\right)$

e. $(17, 7, 5)$

## Hint

Substitute the triple into all three equations. It is a solution only if every equation becomes a true statement.

## Solution

a. $6 - 4 - 1 = 1$, $3 - 3 + 1 = 1$, $9 - 5 - 3 = 1$: all three hold, so it is a solution.

b. $6 + 4 - 1 = 9 \neq 1$: not a solution.

c. $26 - 20 - 2 = 4 \neq 1$: not a solution.

d. $13 - 10 - 2 = 1$, $\frac{13}{2} - \frac{15}{2} + 2 = 1$, $\frac{39}{2} - \frac{25}{2} - 6 = 1$: all three hold, so it is a solution.

e. $34 - 28 - 5 = 1$, $17 - 21 + 5 = 1$, $51 - 35 - 15 = 1$: all three hold, so it is a solution.

The solutions are (a), (d), and (e).
