---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 194
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q194.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^2$ be multiplication by $A$, and let $\mathbf{u}_1 = (0, 1, 1)$, $\mathbf{u}_2 = (2, -1, 1)$, and $\mathbf{u}_3 = (1, 1, -2)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2), T_A(\mathbf{u}_3)\}$ spans $\mathbb{R}^2$.

(a) $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & -1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 1 & -3 \end{bmatrix}$

## Hint

Compute the three image vectors and check whether at least two of them are linearly independent.

## Solution

(a) $A\mathbf{u}_1 = (1, 0)$, $A\mathbf{u}_2 = (1, -2)$, $A\mathbf{u}_3 = (2, 3)$. Since $(1, 0)$ and $(1, -2)$ are independent, the set spans $\mathbb{R}^2$.

(b) $A\mathbf{u}_1 = (1, -1)$, $A\mathbf{u}_2 = (-1, -2)$, $A\mathbf{u}_3 = (1, 8)$. Since $(1, -1)$ and $(-1, -2)$ are independent, the set spans $\mathbb{R}^2$.
