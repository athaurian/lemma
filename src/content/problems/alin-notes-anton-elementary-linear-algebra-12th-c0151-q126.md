---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q126.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, find the Euclidean distance between $\mathbf{u}$ and $\mathbf{v}$ and the cosine of the angle between those vectors. State whether that angle is acute, obtuse, or $90^\circ$.

12. a. $\mathbf{u} = (1, 2, -3, 0)$, $\mathbf{v} = (5, 1, 2, -2)$ b. $\mathbf{u} = (0, 1, 1, 1, 2)$, $\mathbf{v} = (2, 1, 0, -1, 3)$

## Hint

The distance is $\|\mathbf{u} - \mathbf{v}\|$ and the cosine is $\frac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$.

## Solution

a. $\mathbf{u} - \mathbf{v} = (-4, 1, -5, 2)$, so the distance is $\sqrt{16 + 1 + 25 + 4} = \sqrt{46}$. Also $\mathbf{u}\cdot\mathbf{v} = 5 + 2 - 6 + 0 = 1$, $\|\mathbf{u}\| = \sqrt{14}$, and $\|\mathbf{v}\| = \sqrt{34}$, so $\cos\theta = \frac{1}{\sqrt{476}} > 0$: the angle is acute.

b. $\mathbf{u} - \mathbf{v} = (-2, 0, 1, 2, -1)$, so the distance is $\sqrt{4 + 0 + 1 + 4 + 1} = \sqrt{10}$. Also $\mathbf{u}\cdot\mathbf{v} = 0 + 1 + 0 - 1 + 6 = 6$, $\|\mathbf{u}\| = \sqrt{7}$, and $\|\mathbf{v}\| = \sqrt{15}$, so $\cos\theta = \frac{6}{\sqrt{105}} > 0$: the angle is acute.
