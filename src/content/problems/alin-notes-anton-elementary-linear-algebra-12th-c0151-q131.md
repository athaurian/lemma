---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q131.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, verify that the Cauchy-Schwarz inequality holds.

17. a. $\mathbf{u} = (-3, 1, 0)$, $\mathbf{v} = (2, -1, 3)$ b. $\mathbf{u} = (0, 2, 2, 1)$, $\mathbf{v} = (1, 1, 1, 1)$

## Hint

Compute $|\mathbf{u}\cdot\mathbf{v}|$, $\|\mathbf{u}\|$, and $\|\mathbf{v}\|$ and compare $|\mathbf{u}\cdot\mathbf{v}|$ with $\|\mathbf{u}\|\|\mathbf{v}\|$.

## Solution

a. $\mathbf{u}\cdot\mathbf{v} = -6 - 1 + 0 = -7$, so $|\mathbf{u}\cdot\mathbf{v}| = 7$. Also $\|\mathbf{u}\| = \sqrt{10}$ and $\|\mathbf{v}\| = \sqrt{14}$, so $\|\mathbf{u}\|\|\mathbf{v}\| = \sqrt{140} \approx 11.83$. Indeed $7 \leq \sqrt{140}$.

b. $\mathbf{u}\cdot\mathbf{v} = 0 + 2 + 2 + 1 = 5$. Also $\|\mathbf{u}\| = \sqrt{0 + 4 + 4 + 1} = 3$ and $\|\mathbf{v}\| = 2$, so $\|\mathbf{u}\|\|\mathbf{v}\| = 6$. Indeed $5 \leq 6$.
