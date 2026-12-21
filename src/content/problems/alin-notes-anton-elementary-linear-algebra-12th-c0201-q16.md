---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files: []
has_diagram: false
---

## Problem

Find vector and parametric equations of the plane in $\mathbb{R}^3$ that passes through the origin and is orthogonal to $\mathbf{v}$.

$$\mathbf{v} = (3, 1, -6)$$

[Hint: Construct two nonparallel vectors orthogonal to $\mathbf{v}$ in $\mathbb{R}^3$.]

## Hint

The plane is $3x + y - 6z = 0$. Two nonparallel vectors in it are found by inspection, for example $(2, 0, 1)$ and $(0, 6, 1)$.

## Solution

The plane consists of all $(x, y, z)$ with $3x + y - 6z = 0$. The vectors $(2, 0, 1)$ and $(0, 6, 1)$ satisfy this equation and are nonparallel, so
$$(x, y, z) = t_1(2, 0, 1) + t_2(0, 6, 1)$$
with parametric equations $x = 2t_1$, $y = 6t_2$, $z = t_1 + t_2$.
