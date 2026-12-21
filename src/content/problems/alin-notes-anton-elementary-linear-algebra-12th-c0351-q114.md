---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 114
question_label: "6.2 Exercise 19"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q114.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P_2$ have the evaluation inner product at the points $x_0 = -2$, $x_1 = 0$, $x_2 = 2$. Show that the vectors $p = x$ and $q = x^2$ are orthogonal with respect to this inner product.

## Hint

Evaluate both polynomials at the three points and sum the products.

## Solution

At the sample points, $p = x$ takes the values $(-2, 0, 2)$ and $q = x^2$ takes the values $(4, 0, 4)$. Hence

$$\langle p,q\rangle = (-2)(4)+0(0)+2(4) = 0,$$

so $p$ and $q$ are orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q114.py` checks the sum.
