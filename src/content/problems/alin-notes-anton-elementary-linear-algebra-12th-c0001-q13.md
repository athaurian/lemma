---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q13.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, use parametric equations to describe the solution set of the linear equation.

a. $7x - 5y = 3$

b. $3x_1 - 5x_2 + 4x_3 = 7$

c. $-8x_1 + 2x_2 - 5x_3 + 6x_4 = 1$

d. $3v - 8w + 2x - y + 4z = 0$

## Hint

Solve the equation for one variable in terms of the others, then name the remaining variables with parameters.

## Solution

a. Solve for $x$ with $y = t$: $x = \frac{3 + 5t}{7}$, $y = t$.

b. Solve for $x_1$ with $x_2 = s$, $x_3 = t$: $x_1 = \frac{7 + 5s - 4t}{3}$, $x_2 = s$, $x_3 = t$.

c. Solve for $x_2$ with $x_1 = s$, $x_3 = t$, $x_4 = u$: $x_2 = \frac{1}{2} + 4s + \frac{5}{2}t - 3u$.

d. Solve for $y$ with $v = s$, $w = t$, $x = u$, $z = r$: $y = 3s - 8t + 2u + 4r$.
