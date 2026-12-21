---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 44
question_label: "4.5 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q44.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the coordinate vector of $\mathbf{v}$ relative to the basis $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ for $\mathbb{R}^3$.

a. $\mathbf{v} = (2, -1, 3)$; $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (2, 2, 0)$, $\mathbf{v}_3 = (3, 3, 3)$

b. $\mathbf{v} = (5, -12, 3)$; $\mathbf{v}_1 = (1, 2, 3)$, $\mathbf{v}_2 = (-4, 5, 6)$, $\mathbf{v}_3 = (7, -8, 9)$

## Hint

Solve $\mathbf{v} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ component by component.

## Solution

**a.** The third component gives $3c_3 = 3$, so $c_3 = 1$. The second gives $2c_2 + 3 = -1$, so $c_2 = -2$. The first gives $c_1 + 2(-2) + 3 = 2$, so $c_1 = 3$. Hence
$$[\mathbf{v}]_S = (3, -2, 1).$$

**b.** Solving the system $c_1 - 4c_2 + 7c_3 = 5$, $2c_1 + 5c_2 - 8c_3 = -12$, $3c_1 + 6c_2 + 9c_3 = 3$ gives $c_1 = -2$, $c_2 = 0$, $c_3 = 1$. Indeed $-2(1, 2, 3) + (7, -8, 9) = (5, -12, 3)$. Hence
$$[\mathbf{v}]_S = (-2, 0, 1).$$
