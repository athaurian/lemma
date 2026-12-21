---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q117.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, evaluate the given expression with $\mathbf{u} = (2, -2, 3)$, $\mathbf{v} = (1, -3, 4)$, and $\mathbf{w} = (3, 6, -4)$.

3. a. $\|\mathbf{u} + \mathbf{v}\|$ b. $\|\mathbf{u}\| + \|\mathbf{v}\|$ c. $\|-2\mathbf{u} + 2\mathbf{v}\|$ d. $\|3\mathbf{u} - 5\mathbf{v} + \mathbf{w}\|$

## Hint

Compute the vector first, then its norm. Do not expect the norm of a sum to equal the sum of norms.

## Solution

a. $\mathbf{u} + \mathbf{v} = (3, -5, 7)$, so $\|\mathbf{u} + \mathbf{v}\| = \sqrt{9 + 25 + 49} = \sqrt{83}$.

b. $\|\mathbf{u}\| = \sqrt{4 + 4 + 9} = \sqrt{17}$ and $\|\mathbf{v}\| = \sqrt{1 + 9 + 16} = \sqrt{26}$, so the sum is $\sqrt{17} + \sqrt{26}$.

c. $-2\mathbf{u} + 2\mathbf{v} = 2(\mathbf{v} - \mathbf{u}) = 2(-1, -1, 1) = (-2, -2, 2)$, whose norm is $\sqrt{12} = 2\sqrt{3}$.

d. $3\mathbf{u} - 5\mathbf{v} + \mathbf{w} = (6, -6, 9) - (5, -15, 20) + (3, 6, -4) = (4, 15, -15)$, whose norm is $\sqrt{16 + 225 + 225} = \sqrt{466}$.
