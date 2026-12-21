---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 97
question_label: "6.2 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q97.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the cosine of the angle between the vectors with respect to the Euclidean inner product.

a. $u = (-1, 0)$, $v = (3, 8)$

b. $u = (4, 1, 8)$, $v = (1, 0, -3)$

c. $u = (2, 1, 7, -1)$, $v = (4, 0, 0, 0)$

## Hint

Use $\cos\theta = \frac{u\cdot v}{\|u\|\,\|v\|}$.

## Solution

a. $u\cdot v = -3$, $\|u\| = 1$, $\|v\| = \sqrt{73}$, so $\cos\theta = -\frac{3}{\sqrt{73}}$.

b. $u\cdot v = 4+0-24 = -20$, $\|u\| = 9$, $\|v\| = \sqrt{10}$, so $\cos\theta = -\frac{20}{9\sqrt{10}}$.

c. $u\cdot v = 8$, $\|u\| = \sqrt{55}$, $\|v\| = 4$, so $\cos\theta = \frac{8}{4\sqrt{55}} = \frac{2}{\sqrt{55}}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q97.py` checks the three cosines.
