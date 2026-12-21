---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 24
question_label: "24"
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

(a) $T(x, y) = (x,\ y + 1)$
(b) $T(x_1, x_2, x_3) = (x_1,\ x_2,\ \sqrt{x_3})$

## Hint

Check whether $T(\mathbf{0}) = \mathbf{0}$, or look for a failure of homogeneity.

## Solution

(a) $T(0,0) = (0,1) \neq (0,0)$. A matrix transformation must map $\mathbf{0}$ to $\mathbf{0}$, so $T$ is not one.

(b) $T(0,0,1) = (0,0,1)$, but $T(0,0,4) = (0,0,2) \neq 4T(0,0,1)$. Alternatively, $T(0,0,1) + T(0,0,1) = (0,0,2)$ while $T(0,0,2) = (0,0,\sqrt{2})$. Homogeneity (and additivity) fail, so $T$ is not a matrix transformation.
