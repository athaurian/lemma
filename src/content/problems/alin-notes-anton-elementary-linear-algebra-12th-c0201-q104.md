---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 104
question_label: "25"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 215)"
rubric_files: []
has_diagram: false
---

## Problem

The equation $Ax + By = 0$ represents a line through the origin in $\mathbb{R}^2$ if $A$ and $B$ are not both zero. What does this equation represent in $\mathbb{R}^3$ if you think of it as $Ax + By + 0z = 0$? Explain.

## Hint

In $\mathbb{R}^3$ this is the set of vectors orthogonal to the nonzero normal $(A, B, 0)$.

## Solution

In $\mathbb{R}^3$ it represents the plane through the origin with normal vector $(A, B, 0)$, namely
$$\{(x, y, z) : Ax + By = 0\} = \operatorname{span}\{(B, -A, 0), (0, 0, 1)\},$$
provided $A$ and $B$ are not both zero. It is the vertical plane through the origin that contains the $z$-axis and the line $Ax + By = 0$ in the $xy$-plane. Any single linear equation in $x$, $y$, $z$ with a nonzero normal describes a plane through the origin, which is exactly the same object as the line $Ax + By = 0$ but with one extra free coordinate $z$.
