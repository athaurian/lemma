---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 95
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q95.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Find vector and parametric equations for the plane in $\mathbb{R}^3$ that contains the point $P(-2, 1, 0)$ and is parallel to the plane $-8x + 6y - z = 4$.

## Hint

A parallel plane has the same normal vector. Choose two nonparallel vectors orthogonal to that normal as directions.

## Solution

The normal is $\mathbf{n} = (-8, 6, -1)$. Two nonparallel vectors orthogonal to $\mathbf{n}$ are $\mathbf{v}_1 = (3, 4, 0)$ (since $-24 + 24 = 0$) and $\mathbf{v}_2 = (0, 1, 6)$ (since $6 - 6 = 0$). Hence
$$(x, y, z) = (-2, 1, 0) + t_1(3, 4, 0) + t_2(0, 1, 6),$$
with parametric equations $x = -2 + 3t_1$, $y = 1 + 4t_1 + t_2$, $z = 6t_2$.
