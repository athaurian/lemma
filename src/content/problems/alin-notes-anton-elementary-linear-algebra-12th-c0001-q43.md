---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q43.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} 2x_1 + x_2 + 3x_3 &= 0 \\ x_1 + 2x_2 &= 0 \\ x_2 + x_3 &= 0 \end{aligned}$$

## Hint

This is a homogeneous system. Solve for $x_1$ and $x_3$ in terms of $x_2$ and substitute into the first equation.

## Solution

The second equation gives $x_1 = -2x_2$ and the third gives $x_3 = -x_2$. Substitute into the first:
$$2(-2x_2) + x_2 + 3(-x_2) = -6x_2 = 0,$$
so $x_2 = 0$, and then $x_1 = x_3 = 0$. The only solution is the trivial one: $x_1 = x_2 = x_3 = 0$.
