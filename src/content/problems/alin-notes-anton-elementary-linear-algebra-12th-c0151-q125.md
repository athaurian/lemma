---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q125.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, find the Euclidean distance between $\mathbf{u}$ and $\mathbf{v}$ and the cosine of the angle between those vectors. State whether that angle is acute, obtuse, or $90^\circ$.

11. a. $\mathbf{u} = (3, 3, 3)$, $\mathbf{v} = (1, 0, 4)$ b. $\mathbf{u} = (0, -2, -1, 1)$, $\mathbf{v} = (-3, 2, 4, 4)$

## Hint

The distance is $\|\mathbf{u} - \mathbf{v}\|$ and the cosine is $\frac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$. Its sign tells you whether the angle is acute, right, or obtuse.

## Solution

a. $\mathbf{u} - \mathbf{v} = (2, 3, -1)$, so the distance is $\sqrt{4 + 9 + 1} = \sqrt{14}$. Also $\mathbf{u}\cdot\mathbf{v} = 3 + 0 + 12 = 15$, $\|\mathbf{u}\| = 3\sqrt{3}$, and $\|\mathbf{v}\| = \sqrt{17}$, so $\cos\theta = \frac{15}{3\sqrt{51}} = \frac{5}{\sqrt{51}} > 0$: the angle is acute.

b. $\mathbf{u} - \mathbf{v} = (3, -4, -5, -3)$, so the distance is $\sqrt{9 + 16 + 25 + 9} = \sqrt{59}$. Also $\mathbf{u}\cdot\mathbf{v} = 0 - 4 - 4 + 4 = -4$, $\|\mathbf{u}\| = \sqrt{6}$, and $\|\mathbf{v}\| = \sqrt{45} = 3\sqrt{5}$, so $\cos\theta = -\frac{4}{3\sqrt{30}} < 0$: the angle is obtuse.
