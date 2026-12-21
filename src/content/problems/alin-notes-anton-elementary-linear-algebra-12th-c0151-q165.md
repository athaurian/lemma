---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q165.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find $\|\operatorname{proj}_{\mathbf{a}}\mathbf{u}\|$.

13. a. $\mathbf{u} = (1, -2)$, $\mathbf{a} = (-4, -3)$ b. $\mathbf{u} = (3, 0, 4)$, $\mathbf{a} = (2, 3, 3)$

## Hint

$\|\operatorname{proj}_{\mathbf{a}}\mathbf{u}\| = \frac{|\mathbf{u}\cdot\mathbf{a}|}{\|\mathbf{a}\|}$.

## Solution

a. $|\mathbf{u}\cdot\mathbf{a}| = |-4 + 6| = 2$ and $\|\mathbf{a}\| = 5$, so the norm is $\frac{2}{5}$.

b. $|\mathbf{u}\cdot\mathbf{a}| = |6 + 0 + 12| = 18$ and $\|\mathbf{a}\| = \sqrt{4 + 9 + 9} = \sqrt{22}$, so the norm is $\frac{18}{\sqrt{22}}$.
