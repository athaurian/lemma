---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 191
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q191.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Let $W$ be the solution space to the system $A\mathbf{x} = \mathbf{0}$. Determine whether the set $\{\mathbf{u}, \mathbf{v}\}$ spans $W$.
$$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{bmatrix}$$

(a) $\mathbf{u} = (1, 0, -1, 0)$, $\mathbf{v} = (0, 1, 0, -1)$

(b) $\mathbf{u} = (1, 0, -1, 0)$, $\mathbf{v} = (1, 1, -1, -1)$

## Hint

First find the dimension of $W$ as $4 - \operatorname{rank}(A)$, then check whether $\mathbf{u}$ and $\mathbf{v}$ lie in $W$ and are independent.

## Solution

The rank of $A$ is $2$, so $\dim W = 2$.

(a) Both vectors satisfy $A\mathbf{x} = \mathbf{0}$ and are linearly independent, so they form a basis of $W$ and span it.

(b) Both vectors satisfy $A\mathbf{x} = \mathbf{0}$ and are linearly independent, so they also span $W$.
