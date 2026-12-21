---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q132.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, verify that the Cauchy-Schwarz inequality holds.

18. a. $\mathbf{u} = (4, 1, 1)$, $\mathbf{v} = (1, 2, 3)$ b. $\mathbf{u} = (1, 2, 1, 2, 3)$, $\mathbf{v} = (0, 1, 1, 5, -2)$

## Hint

Compute $|\mathbf{u}\cdot\mathbf{v}|$ and $\|\mathbf{u}\|\|\mathbf{v}\|$ and compare.

## Solution

a. $\mathbf{u}\cdot\mathbf{v} = 4 + 2 + 3 = 9$, $\|\mathbf{u}\| = \sqrt{18}$, and $\|\mathbf{v}\| = \sqrt{14}$, so $9 \leq \sqrt{252} \approx 15.87$.

b. $\mathbf{u}\cdot\mathbf{v} = 0 + 2 + 1 + 10 - 6 = 7$, $\|\mathbf{u}\| = \sqrt{1 + 4 + 1 + 4 + 9} = \sqrt{19}$, and $\|\mathbf{v}\| = \sqrt{0 + 1 + 1 + 25 + 4} = \sqrt{31}$, so $7 \leq \sqrt{589} \approx 24.27$.
