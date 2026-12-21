---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 104
question_label: "6.2 Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q104.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 9–10, show that the vectors are orthogonal with respect to the standard inner product on $P_2$.

$$p = -1 - x + 2x^2, \quad q = 2x + x^2$$

## Hint

Multiply matching coefficients and add.

## Solution

The coefficient vectors are $(-1,-1,2)$ and $(0,2,1)$, so

$$\langle p,q\rangle = (-1)(0)+(-1)(2)+2(1) = 0.$$

Hence $p$ and $q$ are orthogonal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q104.py` checks the inner product.
