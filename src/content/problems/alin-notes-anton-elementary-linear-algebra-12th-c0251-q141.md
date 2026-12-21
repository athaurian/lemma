---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 141
question_label: "4.8 Exercise 22"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q141.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \\ 1 & 1 \\ 2 & 0 \end{bmatrix}$. For the given vector $\mathbf{b}$, find the general form of all vectors $\mathbf{x}$ in $\mathbb{R}^2$ for which $T_A(\mathbf{x}) = \mathbf{b}$ if such vectors exist.

a. $\mathbf{b} = (0, 0, 0, 0)$

b. $\mathbf{b} = (1, 1, -1, -1)$

c. $\mathbf{b} = (2, 0, 0, 2)$

## Hint

Write $T_A(x_1, x_2) = (2x_1, x_2, x_1 + x_2, 2x_1)$ and check the four equations for consistency.

## Solution

$T_A(x_1, x_2) = (2x_1, x_2, x_1 + x_2, 2x_1)$.

**a.** $\mathbf{b} = \mathbf{0}$ gives $x_1 = x_2 = 0$, so $\mathbf{x} = (0, 0)$.

**b.** $\mathbf{b} = (1, 1, -1, -1)$: the first two equations give $x_1 = \frac{1}{2}$ and $x_2 = 1$, but then $x_1 + x_2 = \frac{3}{2} \neq -1$. No such vector $\mathbf{x}$ exists.

**c.** $\mathbf{b} = (2, 0, 0, 2)$: the first two equations give $x_1 = 1$ and $x_2 = 0$, but then $x_1 + x_2 = 1 \neq 0$. No such vector $\mathbf{x}$ exists.
