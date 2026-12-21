---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q37.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 518)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find an equation for the image of the line $y = 2x$ that results from the stated transformation.

A shear by a factor 3 in the $x$-direction.

## Hint

The shear sends $(x, y)$ to $(x + 3y, y)$. Substitute $y = 2x$ and eliminate the parameter.

## Solution

The shear in the $x$-direction by a factor $3$ is $(x', y') = (x + 3y, y)$. For a point on $y = 2x$,

$$x' = x + 3(2x) = 7x, \quad y' = 2x.$$

Eliminating $x$: $y' = 2 \cdot \frac{x'}{7}$, so the image is

$$y = \frac{2}{7}x.$$
