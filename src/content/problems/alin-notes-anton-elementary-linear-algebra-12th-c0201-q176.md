---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 176
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q176.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 234)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are in the kernel of $T_A$, where
$$A = \begin{bmatrix} 1 & 2 & 3 & 4 & 5 \\ 6 & 7 & 8 & 9 & 10 \\ 11 & 12 & 13 & 14 & 15 \\ 16 & 17 & 18 & 19 & 20 \\ 21 & 22 & 23 & 24 & 25 \end{bmatrix}$$
and $\mathbf{u} = (1, -2, 1, 0, 0)$, $\mathbf{v} = (5, 0, 1, -2, 1)$, $\mathbf{w} = (3, -4, 0, 0, 1)$.

## Hint

Compute $A\mathbf{u}$, $A\mathbf{v}$, and $A\mathbf{w}$ and check which are zero.

## Solution

The rows of $A$ satisfy row$_k$ $= k\,\text{row}_1 + (k - 1)(1, 1, 1, 1, 1)$ in the sense that consecutive rows differ by $(5, 5, 5, 5, 5)$, so $\operatorname{rank}(A) = 2$.

Direct computation gives
$$A\mathbf{u} = \mathbf{0}, \qquad A\mathbf{v} = (5, 30, 55, 80, 105)^T \neq \mathbf{0}, \qquad A\mathbf{w} = \mathbf{0}.$$
So $\mathbf{u}$ and $\mathbf{w}$ are in the kernel and $\mathbf{v}$ is not. Note that the kernel is $3$-dimensional: for example $(1, -2, 1, 0, 0)$, $(2, -3, 0, 1, 0)$, and $(3, -4, 0, 0, 1)$ form a basis.
