---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q57.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, solve the following systems, where $a$, $b$, and $c$ are constants.

$$\begin{aligned} 2x + y &= a \\ 3x + 6y &= b \end{aligned}$$

## Hint

The coefficient matrix is invertible, so the solution is unique for every right-hand side. Eliminate $y$ by subtracting a suitable multiple of the first equation.

## Solution

Subtract 3 times the first equation from 2 times the second to eliminate $x$:
$$(6x + 12y) - (6x + 3y) = 2b - 3a \implies 9y = 2b - 3a \implies y = \frac{2b - 3a}{9}.$$
Then $2x = a - y = \frac{9a - 2b + 3a}{9} = \frac{12a - 2b}{9}$, so
$$x = \frac{6a - b}{9}.$$

The solution is $x = \frac{2a}{3} - \frac{b}{9}$, $y = -\frac{a}{3} + \frac{2b}{9}$.
