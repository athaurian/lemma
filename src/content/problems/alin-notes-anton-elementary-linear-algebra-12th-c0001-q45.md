---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q45.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} 3x_1 + x_2 + x_3 + x_4 &= 0 \\ 5x_1 - x_2 + x_3 - x_4 &= 0 \end{aligned}$$

## Hint

Two equations in four unknowns leave two free variables. Eliminate $x_2$ by adding the equations.

## Solution

Adding the two equations gives $8x_1 + 2x_3 = 0$, so $x_3 = -4x_1$. Subtracting the first equation from the second gives $2x_1 - 2x_2 - 2x_4 = 0$, so $x_2 = x_1 - x_4$.

With $x_1 = s$ and $x_4 = t$: $x_1 = s$, $x_2 = s - t$, $x_3 = -4s$, $x_4 = t$. Equivalently, with $x_3 = u$ and $x_4 = v$: $x_1 = -\frac{u}{4}$, $x_2 = -\frac{u}{4} - v$, $x_3 = u$, $x_4 = v$.
