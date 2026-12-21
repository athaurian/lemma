---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 99
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Find a point-normal equation for the plane that contains the point $P(-5, 1, 0)$ and is orthogonal to the line with parametric equations $x = 3 - 5t$, $y = 2t$, $z = 7$.

## Hint

The plane is normal to the line, so its normal vector is the direction vector of the line.

## Solution

The line has direction $\mathbf{d} = (-5, 2, 0)$, which is the normal of the plane. With the point $P(-5, 1, 0)$,
$$-5(x + 5) + 2(y - 1) + 0(z - 0) = 0,$$
that is, $-5x + 2y = 27$.
