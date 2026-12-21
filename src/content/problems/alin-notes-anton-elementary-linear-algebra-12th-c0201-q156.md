---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 156
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

A line $L$ through the origin in $\mathbb{R}^3$ can be represented by parametric equations of the form $x = at$, $y = bt$, and $z = ct$. Use these equations to show that $L$ is a subspace of $\mathbb{R}^3$ by showing that if $\mathbf{v}_1 = (x_1, y_1, z_1)$ and $\mathbf{v}_2 = (x_2, y_2, z_2)$ are points on $L$ and $k$ is any real number, then $k\mathbf{v}_1$ and $\mathbf{v}_1 + \mathbf{v}_2$ are also points on $L$.

## Hint

Points on $L$ have the form $t(a, b, c)$. Express $\mathbf{v}_1$ and $\mathbf{v}_2$ with parameters $t_1$ and $t_2$.

## Solution

If $\mathbf{v}_1 = t_1(a, b, c)$ and $\mathbf{v}_2 = t_2(a, b, c)$, then
$$k\mathbf{v}_1 = (kt_1)(a, b, c), \qquad \mathbf{v}_1 + \mathbf{v}_2 = (t_1 + t_2)(a, b, c),$$
which are again of the form $t(a, b, c)$, hence points on $L$. Since $L$ also contains $\mathbf{0}$ (take $t = 0$), it satisfies the Subspace Test.
