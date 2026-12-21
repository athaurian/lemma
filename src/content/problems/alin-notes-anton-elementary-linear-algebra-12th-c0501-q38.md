---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q38.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 518)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find an equation for the image of the line $y = 2x$ that results from the stated transformation.

A compression with factor $1/2$ in the $y$-direction.

## Hint

The compression sends $(x, y)$ to $(x, y/2)$.

## Solution

Under the compression, $(x', y') = (x, y/2)$. A point of the line satisfies $y = 2x$, so

$$x' = x, \quad y' = \frac{y}{2} = \frac{2x}{2} = x = x'.$$

The image is therefore the line

$$y = x.$$
