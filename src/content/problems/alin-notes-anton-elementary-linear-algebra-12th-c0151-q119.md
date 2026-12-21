---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, evaluate the given expression with $\mathbf{u} = (-2, -1, 4, 5)$, $\mathbf{v} = (3, 1, -5, 7)$, and $\mathbf{w} = (-6, 2, 1, 1)$.

5. a. $\|3\mathbf{u} - 5\mathbf{v} + \mathbf{w}\|$ b. $\|3\mathbf{u}\| - 5\|\mathbf{v}\| + \|\mathbf{w}\|$ c. $\|-\|\mathbf{u}\|\mathbf{v}\|$

## Hint

Compute each vector first. For (c), use the fact that $\|k\mathbf{v}\| = |k|\|\mathbf{v}\|$ with $k = -\|\mathbf{u}\|$.

## Solution

a. $3\mathbf{u} - 5\mathbf{v} + \mathbf{w} = (-6, -3, 12, 15) - (15, 5, -25, 35) + (-6, 2, 1, 1) = (-27, -6, 38, -19)$, whose norm is $\sqrt{729 + 36 + 1444 + 361} = \sqrt{2570}$.

b. $\|\mathbf{u}\| = \sqrt{4 + 1 + 16 + 25} = \sqrt{46}$, $\|\mathbf{v}\| = \sqrt{9 + 1 + 25 + 49} = \sqrt{84} = 2\sqrt{21}$, and $\|\mathbf{w}\| = \sqrt{36 + 4 + 1 + 1} = \sqrt{42}$. So the expression is $3\sqrt{46} - 10\sqrt{21} + \sqrt{42}$.

c. $\|-\|\mathbf{u}\|\mathbf{v}\| = \|\mathbf{u}\|\|\mathbf{v}\| = \sqrt{46}\sqrt{84} = \sqrt{3864} = 2\sqrt{966}$.
