---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 53
question_label: "4.5 Exercise 22"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q53.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$, and let $\mathbf{u} = (1, -2, -1)$. Find the coordinate vector of $T_A(\mathbf{u})$ relative to the basis $S = \{(1, 1, 0), (0, 1, 1), (1, 1, 1)\}$ for $\mathbb{R}^3$.

a. $A = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 1 & 1 \\ 0 & -1 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 1 \end{bmatrix}$

## Hint

Compute $T_A(\mathbf{u}) = A\mathbf{u}$ first, then solve $A\mathbf{u} = c_1\mathbf{s}_1 + c_2\mathbf{s}_2 + c_3\mathbf{s}_3$.

## Solution

**a.** $A\mathbf{u} = (2 + 2, 1 - 2 - 1, 2 - 2) = (4, -2, 0)$. Solving
$$(4, -2, 0) = c_1(1, 1, 0) + c_2(0, 1, 1) + c_3(1, 1, 1)$$
gives $c_1 + c_3 = 4$, $c_1 + c_2 + c_3 = -2$, and $c_2 + c_3 = 0$. Hence $c_3 = 6$, $c_2 = -6$, $c_1 = -2$, and
$[T_A(\mathbf{u})]_S = (-2, -6, 6)$.

**b.** $A\mathbf{u} = (-2, 1 - 1, -1) = (-2, 0, -1)$. Solving
$$(-2, 0, -1) = c_1(1, 1, 0) + c_2(0, 1, 1) + c_3(1, 1, 1)$$
gives $c_1 + c_3 = -2$, $c_1 + c_2 + c_3 = 0$, and $c_2 + c_3 = -1$. Hence $c_3 = -3$, $c_2 = 2$, $c_1 = 1$, and
$[T_A(\mathbf{u})]_S = (1, 2, -3)$.
