---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $T(x, y) = (0, 0)$ defines a matrix operator on $R^2$ but $T(x, y) = (1, 1)$ does not.

## Hint

Check the zero vector first.

## Solution

The first map is multiplication by the $2 \times 2$ zero matrix, so it is a matrix operator (it is additive and homogeneous).

The second map sends $(0,0)$ to $(1,1)$ instead of $(0,0)$, so it fails to be linear and cannot be a matrix operator.
