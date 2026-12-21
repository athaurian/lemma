---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 54
question_label: "6.1 Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, find the standard inner product on $P_2$ of the given polynomials.

$$p = -2 + x + 3x^2, \quad q = 4 - 7x^2$$

## Hint

For the standard inner product on $P_n$, multiply the coefficients of like powers and add.

## Solution

The coefficient vectors are $(-2, 1, 3)$ and $(4, 0, -7)$, so

$$\langle p,q\rangle = (-2)(4)+1(0)+3(-7) = -8-21 = -29.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q54.py` recomputes the inner product.
