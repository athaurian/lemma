---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 184 / book p. -11)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, evaluate the given expression with $\mathbf{u} = (-2, -1, 4, 5)$, $\mathbf{v} = (3, 1, -5, 7)$, and $\mathbf{w} = (-6, 2, 1, 1)$.

6. a. $\|\mathbf{u}\| + \|-2\mathbf{v}\| + \|-3\mathbf{w}\|$ b. $\|\|\mathbf{u} - \mathbf{v}\|\mathbf{w}\|$

## Hint

For (b), the scalar $\|\mathbf{u} - \mathbf{v}\|$ factors out of the outer norm.

## Solution

a. $\|\mathbf{u}\| = \sqrt{46}$, $\|-2\mathbf{v}\| = 2\|\mathbf{v}\| = 2\sqrt{84} = 4\sqrt{21}$, and $\|-3\mathbf{w}\| = 3\|\mathbf{w}\| = 3\sqrt{42}$. The sum is $\sqrt{46} + 4\sqrt{21} + 3\sqrt{42}$.

b. $\mathbf{u} - \mathbf{v} = (-5, -2, 9, -2)$ has norm $\sqrt{25 + 4 + 81 + 4} = \sqrt{114}$, so $\|\|\mathbf{u} - \mathbf{v}\|\mathbf{w}\| = \sqrt{114}\,\|\mathbf{w}\| = \sqrt{114}\sqrt{42} = \sqrt{4788} = 6\sqrt{133}$.
