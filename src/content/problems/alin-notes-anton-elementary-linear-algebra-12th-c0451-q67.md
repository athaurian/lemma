---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 67
question_label: "8.1 Exercise 3"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : \mathbb{R}^{3} \to \mathbb{R}$, where $T(\mathbf{u}) = \|\mathbf{u}\|$.

## Hint

Test homogeneity with a negative scalar.

## Solution

The map is **not linear**. Take $\mathbf{u} = (1,0,0)$ and $k = -1$. Then
$$T(k\mathbf{u}) = T(-1,0,0) = 1 \neq -1 = kT(\mathbf{u}).$$
So $T$ fails the homogeneity property (it is not even additive in general).
