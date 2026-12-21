---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 73
question_label: "6.1 Exercise 30"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q73.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 29–30, sketch the unit circle in $R^2$ using the given inner product.

$$\langle u, v\rangle = 2u_1v_1 + u_2v_2$$

## Hint

Set $\langle (x,y),(x,y)\rangle = 1$.

## Solution

For $u = (x,y)$, $\|u\| = 1$ means

$$2x^2 + y^2 = 1, \quad \text{that is} \quad \frac{x^2}{1/2} + \frac{y^2}{1} = 1.$$

This is an ellipse with $x$-intercepts $\pm 1/\sqrt2$ and $y$-intercepts $\pm 1$:

![Unit circle of the weighted inner product, an ellipse with semi-axes 1 over sqrt 2 and 1](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0351-q73-fig1.svg)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q73.py` checks the intercepts against the inner product.
