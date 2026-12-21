---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 97
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q97.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Find vector and parametric equations for the plane in $\mathbb{R}^3$ with equation $2x - 6y + 3z = 5$.

## Hint

Find one point on the plane and two nonparallel vectors orthogonal to the normal $(2, -6, 3)$.

## Solution

A point on the plane is $(0, 0, \tfrac{5}{3})$. Two nonparallel vectors orthogonal to $\mathbf{n} = (2, -6, 3)$ are $\mathbf{v}_1 = (3, 1, 0)$ and $\mathbf{v}_2 = (0, 1, 2)$. Hence
$$(x, y, z) = (0, 0, \tfrac{5}{3}) + t_1(3, 1, 0) + t_2(0, 1, 2),$$
with parametric equations $x = 3t_1$, $y = t_1 + t_2$, $z = \tfrac{5}{3} + 2t_2$.
