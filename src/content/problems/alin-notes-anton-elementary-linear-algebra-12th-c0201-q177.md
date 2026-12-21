---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 177
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 240)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

Which of the following are linear combinations of $\mathbf{u} = (0, -2, 2)$ and $\mathbf{v} = (1, 3, -1)$?

(a) $(2, 2, 2)$

(b) $(0, 4, 5)$

(c) $(0, 0, 0)$

## Hint

Solve $c_1\mathbf{u} + c_2\mathbf{v} = \mathbf{x}$ for each target $\mathbf{x}$, for example using the first coordinate to fix $c_2$.

## Solution

(a) From the first coordinate $c_2 = 2$, then the second coordinate gives $-2c_1 + 6 = 2$, so $c_1 = 2$, and the third gives $4 - 2 = 2$. Hence $(2, 2, 2) = 2\mathbf{u} + 2\mathbf{v}$.

(b) $c_2 = 0$, then $-2c_1 = 4$ gives $c_1 = -2$, but the third coordinate would be $-4 \neq 5$. Not a linear combination.

(c) $(0, 0, 0) = 0\mathbf{u} + 0\mathbf{v}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): (a), (c)
