---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 55
question_label: "6.1 Exercise 12"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q55.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, find the standard inner product on $P_2$ of the given polynomials.

$$p = -5 + 2x + x^2, \quad q = 3 + 2x - 4x^2$$

## Hint

Multiply matching coefficients and add the three products.

## Solution

$$\langle p,q\rangle = (-5)(3)+2(2)+1(-4) = -15+4-4 = -15.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q55.py` recomputes the inner product.
