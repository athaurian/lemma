---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 96
question_label: "6.2 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q96.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, find the cosine of the angle between the vectors with respect to the Euclidean inner product.

a. $u = (1, -3)$, $v = (2, 4)$

b. $u = (-1, 5, 2)$, $v = (2, 4, -9)$

c. $u = (1, 0, 1, 0)$, $v = (-3, -3, -3, -3)$

## Hint

Use $\cos\theta = \frac{u\cdot v}{\|u\|\,\|v\|}$.

## Solution

a. $u\cdot v = 2-12 = -10$, $\|u\| = \sqrt{10}$, $\|v\| = \sqrt{20} = 2\sqrt5$, so $\cos\theta = \frac{-10}{\sqrt{10}\cdot 2\sqrt5} = -\frac{1}{\sqrt2}$.

b. $u\cdot v = -2+20-18 = 0$, so $\cos\theta = 0$ (the vectors are orthogonal).

c. $u\cdot v = -3+0-3+0 = -6$, $\|u\| = \sqrt2$, $\|v\| = 6$, so $\cos\theta = \frac{-6}{6\sqrt2} = -\frac{1}{\sqrt2}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q96.py` checks the three cosines.
