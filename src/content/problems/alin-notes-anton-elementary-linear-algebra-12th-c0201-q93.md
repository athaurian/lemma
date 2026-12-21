---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 93
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q93.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Find vector and parametric equations for the line in $\mathbb{R}^3$ that contains the point $P(-1, 6, 0)$ and is orthogonal to the plane $4x - z = 5$.

## Hint

The line is normal to the plane, so its direction is the plane's normal vector.

## Solution

The plane $4x - z = 5$ has normal $\mathbf{n} = (4, 0, -1)$, which is the direction of the line:
$$(x, y, z) = (-1, 6, 0) + t(4, 0, -1),$$
with parametric equations $x = -1 + 4t$, $y = 6$, $z = -t$.
