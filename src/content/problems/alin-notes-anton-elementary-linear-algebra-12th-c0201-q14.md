---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q14.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 203)"
rubric_files: []
has_diagram: false
---

## Problem

Find vector and parametric equations of the line in $\mathbb{R}^2$ that passes through the origin and is orthogonal to $\mathbf{v}$.

$$\mathbf{v} = (1, -4)$$

## Hint

A vector $(x, y)$ orthogonal to $\mathbf{v} = (1, -4)$ satisfies $x - 4y = 0$, so the line has direction $(4, 1)$.

## Solution

The line consists of all $(x, y)$ with $x - 4y = 0$, which is the line in the direction $(4, 1)$ through the origin. So
$$(x, y) = t(4, 1)$$
and parametric equations are $x = 4t$ and $y = t$.
