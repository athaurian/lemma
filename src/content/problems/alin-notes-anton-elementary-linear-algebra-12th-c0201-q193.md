---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 193
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q193.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by $A$, and let $\mathbf{u}_1 = (1, 2)$ and $\mathbf{u}_2 = (-1, 1)$. Determine whether the set $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2)\}$ spans $\mathbb{R}^2$.

(a) $A = \begin{bmatrix} 1 & -1 \\ 0 & 2 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & -1 \\ -2 & 2 \end{bmatrix}$

## Hint

Compute the two image vectors and check whether they are linearly independent (nonzero determinant).

## Solution

(a) $A\mathbf{u}_1 = (1 - 2, 4) = (-1, 4)$ and $A\mathbf{u}_2 = (-1 - 1, 2 + 2) = (-2, 4)$. The determinant $\det\begin{bmatrix} -1 & -2 \\ 4 & 4 \end{bmatrix} = -4 + 8 = 4 \neq 0$, so the set spans $\mathbb{R}^2$.

(b) $A\mathbf{u}_1 = (1 - 2, -2 + 4) = (-1, 2)$ and $A\mathbf{u}_2 = (-1 - 1, 2 + 2) = (-2, 4) = 2(-1, 2)$. The two vectors are dependent, so the set does not span $\mathbb{R}^2$.
