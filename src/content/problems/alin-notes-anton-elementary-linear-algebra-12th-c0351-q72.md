---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 72
question_label: "6.1 Exercise 29"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q72.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 29–30, sketch the unit circle in $R^2$ using the given inner product.

$$\langle u, v\rangle = \tfrac{1}{4}u_1v_1 + \tfrac{1}{16}u_2v_2$$

## Hint

The unit circle is the set of points $(x,y)$ with $\langle (x,y),(x,y)\rangle = 1$.

## Solution

For $u = (x,y)$ the condition $\|u\| = 1$ is

$$\tfrac{1}{4}x^2 + \tfrac{1}{16}y^2 = 1, \quad \text{that is} \quad \frac{x^2}{4} + \frac{y^2}{16} = 1.$$

This is an ellipse with $x$-intercepts $\pm2$ and $y$-intercepts $\pm4$:

![Unit circle of the weighted inner product, an ellipse with semi-axes 2 and 4](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0351-q72-fig1.svg)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q72.py` checks the intercepts against the inner product.
