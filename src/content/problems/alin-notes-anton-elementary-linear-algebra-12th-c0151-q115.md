---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q115.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find the norm of $\mathbf{v}$, and a unit vector that is oppositely directed to $\mathbf{v}$.

1. a. $\mathbf{v} = (2, 2, 2)$ b. $\mathbf{v} = (1, 0, 2, 1, 3)$

## Hint

The norm is $\sqrt{\mathbf{v}\cdot\mathbf{v}}$, and a unit vector in the opposite direction is $-\mathbf{v}/\|\mathbf{v}\|$.

## Solution

a. $\|\mathbf{v}\| = \sqrt{4 + 4 + 4} = \sqrt{12} = 2\sqrt{3}$, and $-\frac{\mathbf{v}}{\|\mathbf{v}\|} = -\frac{1}{2\sqrt{3}}(2, 2, 2) = \left(-\frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}\right)$.

b. $\|\mathbf{v}\| = \sqrt{1 + 0 + 4 + 1 + 9} = \sqrt{15}$, and $-\frac{\mathbf{v}}{\|\mathbf{v}\|} = \left(-\frac{1}{\sqrt{15}}, 0, -\frac{2}{\sqrt{15}}, -\frac{1}{\sqrt{15}}, -\frac{3}{\sqrt{15}}\right)$.
