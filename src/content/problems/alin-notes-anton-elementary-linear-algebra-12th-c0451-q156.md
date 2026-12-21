---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 156
question_label: "8.3 Exercise 1"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q156.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–8, state whether the transformation is an isomorphism. No proof required.

$c_0 + c_1x \mapsto (c_0 - c_1, c_1)$ from $P_1$ to $\mathbb{R}^{2}$.

## Hint

A linear map between spaces of the same finite dimension is an isomorphism exactly when its kernel is $\{0\}$.

## Solution

The map is linear, and $(c_0 - c_1, c_1) = (0,0)$ gives $c_1 = 0$ and $c_0 = 0$, so the kernel is $\{0\}$. Since $\dim P_1 = \dim \mathbb{R}^{2} = 2$, the map is onto and hence **an isomorphism**.
