---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 39
question_label: "39"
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

Let $T : R^2 \to R^2$ be a linear operator for which the images of the standard basis vectors for $R^2$ are $T(\mathbf{e}_1) = (a, b)$ and $T(\mathbf{e}_2) = (c, d)$. Find $T(1, 1)$.

## Hint

$(1,1) = \mathbf{e}_1 + \mathbf{e}_2$ and $T$ is additive.

## Solution

$$T(1,1) = T(\mathbf{e}_1 + \mathbf{e}_2) = T(\mathbf{e}_1) + T(\mathbf{e}_2) = (a, b) + (c, d) = (a + c,\ b + d).$$
