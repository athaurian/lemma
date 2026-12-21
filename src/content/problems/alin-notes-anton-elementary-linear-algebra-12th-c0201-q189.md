---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 189
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q189.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A: \mathbb{R}^2 \to \mathbb{R}^3$ be multiplication by $A$. Determine whether the vector $\mathbf{u} = (1, 1, 1)$ is in the span of $\{T_A(\mathbf{e}_1), T_A(\mathbf{e}_2)\}$.

(a) $A = \begin{bmatrix} 0 & 2 \\ 1 & -2 \\ 1 & 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 0 & 2 \\ 1 & 1 \\ 2 & 0 \end{bmatrix}$

## Hint

$T_A(\mathbf{e}_1)$ and $T_A(\mathbf{e}_2)$ are the columns of $A$, so solve $c_1\mathbf{a}_1 + c_2\mathbf{a}_2 = \mathbf{u}$.

## Solution

(a) The columns are $(0, 1, 1)$ and $(2, -2, 0)$. From the first coordinate $c_2 = \tfrac{1}{2}$, the second gives $c_1 - 1 = 1$, so $c_1 = 2$, but the third gives $c_1 = 1$, a contradiction. Hence $\mathbf{u}$ is not in the span.

(b) The columns are $(0, 1, 2)$ and $(2, 1, 0)$. The equations $2c_2 = 1$, $c_1 + c_2 = 1$, $2c_1 = 1$ have the solution $c_1 = c_2 = \tfrac{1}{2}$, so $\mathbf{u}$ is in the span.
