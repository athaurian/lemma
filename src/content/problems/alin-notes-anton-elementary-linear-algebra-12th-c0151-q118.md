---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, evaluate the given expression with $\mathbf{u} = (2, -2, 3)$, $\mathbf{v} = (1, -3, 4)$, and $\mathbf{w} = (3, 6, -4)$.

4. a. $\|\mathbf{u} + \mathbf{v} + \mathbf{w}\|$ b. $\|\mathbf{u} - \mathbf{v}\|$ c. $\|3\mathbf{v}\| - 3\|\mathbf{v}\|$ d. $\|\mathbf{u}\| - \|\mathbf{v}\|$

## Hint

Compute the vector first, then its norm. Part (c) follows from $\|k\mathbf{v}\| = |k|\|\mathbf{v}\|$.

## Solution

a. $\mathbf{u} + \mathbf{v} + \mathbf{w} = (6, 1, 3)$, so the norm is $\sqrt{36 + 1 + 9} = \sqrt{46}$.

b. $\mathbf{u} - \mathbf{v} = (1, 1, -1)$, so the norm is $\sqrt{3}$.

c. $\|3\mathbf{v}\| = 3\|\mathbf{v}\|$, so the difference is $0$.

d. $\sqrt{17} - \sqrt{26}$ (which is negative, since $\sqrt{17} < \sqrt{26}$).
