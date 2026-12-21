---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q166.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find $\|\operatorname{proj}_{\mathbf{a}}\mathbf{u}\|$.

14. a. $\mathbf{u} = (5, 6)$, $\mathbf{a} = (2, -1)$ b. $\mathbf{u} = (3, -2, 6)$, $\mathbf{a} = (1, 2, -7)$

## Hint

$\|\operatorname{proj}_{\mathbf{a}}\mathbf{u}\| = \frac{|\mathbf{u}\cdot\mathbf{a}|}{\|\mathbf{a}\|}$.

## Solution

a. $|\mathbf{u}\cdot\mathbf{a}| = |10 - 6| = 4$ and $\|\mathbf{a}\| = \sqrt{5}$, so the norm is $\frac{4}{\sqrt{5}}$.

b. $|\mathbf{u}\cdot\mathbf{a}| = |3 - 4 - 42| = 43$ and $\|\mathbf{a}\| = \sqrt{1 + 4 + 49} = \sqrt{54} = 3\sqrt{6}$, so the norm is $\frac{43}{3\sqrt{6}}$.
