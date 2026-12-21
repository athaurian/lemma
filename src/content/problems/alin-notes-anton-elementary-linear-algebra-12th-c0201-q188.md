---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 188
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q188.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by $A$. Determine whether the vector $\mathbf{u} = (1, 2)$ is in the span of $\{T_A(\mathbf{e}_1), T_A(\mathbf{e}_2)\}$.

(a) $A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$

## Hint

$T_A(\mathbf{e}_1)$ and $T_A(\mathbf{e}_2)$ are the columns of $A$, so the question asks whether $\mathbf{u}$ is in the column space of $A$.

## Solution

(a) The columns are $(1, 0)$ and $(2, 1)$. Solving $c_1(1, 0) + c_2(2, 1) = (1, 2)$ gives $c_2 = 2$ and $c_1 = -3$, so $\mathbf{u}$ is in the span.

(b) The columns are $(1, 1)$ and $(1, 1)$, so the span is the line $t(1, 1)$. Since $(1, 2)$ is not a multiple of $(1, 1)$, $\mathbf{u}$ is not in the span.
