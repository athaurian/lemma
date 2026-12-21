---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q12.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Under what conditions on $a$ and $b$ will the linear system have no solutions, one solution, infinitely many solutions?

$$\begin{aligned} 2x - 3y &= a \\ 4x - 6y &= b \end{aligned}$$

## Hint

Multiply the first equation by 2 and compare it with the second. The coefficient matrix is singular, so a unique solution is impossible.

## Solution

Twice the first equation is $4x - 6y = 2a$, which has the same left side as the second equation.

- If $b = 2a$, the two equations coincide and the system has infinitely many solutions: $x = \frac{a + 3t}{2}$, $y = t$.
- If $b \neq 2a$, the two equations demand different constants for the same left side, so the system has no solutions.

There is never exactly one solution, because the rows of the coefficient matrix are proportional: its determinant is $2 \cdot (-6) - (-3) \cdot 4 = 0$.
