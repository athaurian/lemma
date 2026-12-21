---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 132
question_label: "6.2 Exercise 37"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $V$ be an inner product space. Show that if $u$ and $v$ are orthogonal unit vectors in $V$, then $\|u-v\| = \sqrt2$.

## Hint

Expand $\|u-v\|^2$ and use $\langle u,v\rangle = 0$, $\|u\| = \|v\| = 1$.

## Solution

$$\|u-v\|^2 = \langle u-v,u-v\rangle = \|u\|^2-2\langle u,v\rangle+\|v\|^2 = 1-0+1 = 2,$$

so $\|u-v\| = \sqrt2$. Geometrically, $u$ and $v$ are perpendicular unit vectors, so together with $u-v$ they form an isosceles right triangle with hypotenuse $\sqrt2$.
