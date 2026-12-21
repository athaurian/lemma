---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q15.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–16, each linear system has infinitely many solutions. Use parametric equations to describe its solution set.

a. $$\begin{aligned} 2x - 3y &= 1 \\ 6x - 9y &= 3 \end{aligned}$$

b. $$\begin{aligned} x_1 + 3x_2 - x_3 &= -4 \\ 3x_1 + 9x_2 - 3x_3 &= -12 \\ -x_1 - 3x_2 + x_3 &= 4 \end{aligned}$$

## Hint

Reduce to the equations that actually restrict the unknowns. Each one left has a leading variable you can express through the free ones.

## Solution

a. The second equation is three times the first, so only $2x - 3y = 1$ matters. With $y = t$:
$$x = \frac{1 + 3t}{2}, \quad y = t.$$

b. The second equation is 3 times the first and the third is $-1$ times the first, so only $x_1 + 3x_2 - x_3 = -4$ matters. With $x_2 = s$, $x_3 = t$:
$$x_1 = -4 - 3s + t, \quad x_2 = s, \quad x_3 = t.$$
