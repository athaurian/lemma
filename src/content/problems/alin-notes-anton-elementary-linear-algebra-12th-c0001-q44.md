---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q44.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} 2x - y - 3z &= 0 \\ -x + 2y - 3z &= 0 \\ x + y + 4z &= 0 \end{aligned}$$

## Hint

Add the second and third equations to eliminate $x$, then work with the result and the first equation.

## Solution

Adding the second and third equations gives $3y + z = 0$, so $z = -3y$. The second equation then gives $-x + 2y + 9y = 0$, so $x = 11y$. Substituting into the first:
$$2(11y) - y - 3(-3y) = 30y = 0,$$
so $y = 0$, and then $x = z = 0$. The only solution is $x = y = z = 0$.
