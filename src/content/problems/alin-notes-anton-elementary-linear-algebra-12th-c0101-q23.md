---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23–24, use Theorem 1.8.2 to show that $T$ is not a matrix transformation.

(a) $T(x, y) = (x^2,\ y)$
(b) $T(x, y, z) = (x,\ y,\ xz)$

## Hint

Find vectors that violate additivity or homogeneity.

## Solution

(a) $T(2,0) = (4,0)$, but $2T(1,0) = 2(1,0) = (2,0)$. Since $T(2,0) \neq 2T(1,0)$, $T$ is not homogeneous, hence not a matrix transformation.

(b) $T(1,0,0) + T(0,0,1) = (1,0,0) + (0,0,0) = (1,0,0)$, while $T((1,0,0) + (0,0,1)) = T(1,0,1) = (1,0,1)$. Additivity fails, so $T$ is not a matrix transformation.
