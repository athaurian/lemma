---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.1 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex11"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, use parametric equations to describe the solution set of the linear equation.

a. $x + 10y = 2$

b. $x_1 + 3x_2 - 12x_3 = 3$

c. $4x_1 + 2x_2 + 3x_3 + x_4 = 20$

d. $v + w + x - 5y + 7z = 0$

## Hint

One equation in several unknowns leaves all but one variable free: choose those as parameters and express the remaining variable.

## Solution

a. $x = 2 - 10t$, $y = t$.

b. $x_1 = 3 - 3s + 12t$, $x_2 = s$, $x_3 = t$.

c. $x_4 = 20 - 4x_1 - 2x_2 - 3x_3$. Equivalently, $x_1 = s$, $x_2 = t$, $x_3 = u$, $x_4 = 20 - 4s - 2t - 3u$.

d. $x = -v - w + 5y - 7z$. Equivalently, $v = s$, $w = t$, $y = u$, $z = r$, $x = -s - t + 5u - 7r$.
