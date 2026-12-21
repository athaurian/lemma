---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q206"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "determinants"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (pp. 139-140)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $(x_{1}, y_{1})$, $(x_{2}, y_{2})$, and $(x_{3}, y_{3})$ are collinear points if and only if

$$\begin{vmatrix} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{vmatrix} = 0.$$

## Hint

A zero determinant means the rows are linearly dependent, and a linear relation among the rows is exactly a line equation through the three points.

## Solution

Write $D = \begin{vmatrix} x_{1} & y_{1} & 1 \\ x_{2} & y_{2} & 1 \\ x_{3} & y_{3} & 1 \end{vmatrix}$.

($\Rightarrow$) Suppose the three points lie on a line $\alpha x + \beta y + \gamma = 0$ with $(\alpha, \beta) \neq (0,0)$. Then the nonzero vector $(\alpha, \beta, \gamma)^{T}$ is annihilated by each row $(x_{i}, y_{i}, 1)$, so the rows of the matrix are linearly dependent and $D = 0$.

($\Leftarrow$) Suppose $D = 0$. Then the rows are linearly dependent, so there exist $\alpha, \beta, \gamma$, not all zero, with

$$\alpha x_{i} + \beta y_{i} + \gamma = 0 \quad \text{for } i = 1, 2, 3.$$

If $\alpha = \beta = 0$, then $\gamma \neq 0$ and the equations give $\gamma = 0$, a contradiction. Hence $(\alpha, \beta) \neq (0,0)$, the equation $\alpha x + \beta y + \gamma = 0$ is a genuine line, and all three points lie on it. Therefore the points are collinear.
