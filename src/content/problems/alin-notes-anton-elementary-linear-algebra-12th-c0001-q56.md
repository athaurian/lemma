---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q56.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–28, what condition, if any, must $a$, $b$, and $c$ satisfy for the linear system to be consistent?

$$\begin{aligned} x + 3y + z &= a \\ -x - 2y + z &= b \\ 3x + 7y - z &= c \end{aligned}$$

## Hint

Add the first equation to the second to eliminate $x$, then subtract 3 times the first from the third and combine.

## Solution

Adding the first equation to the second gives $y + 2z = a + b$. Subtracting 3 times the first equation from the third gives $-2y - 4z = c - 3a$. Adding twice the first of these to the second:
$$0 = 2(a + b) + (c - 3a) = -a + 2b + c.$$
So the system is consistent exactly when $a = 2b + c$.
