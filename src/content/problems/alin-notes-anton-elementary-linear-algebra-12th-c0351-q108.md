---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 108
question_label: "6.2 Exercise 13"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q108.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, show that the vectors are not orthogonal with respect to the Euclidean inner product on $R^2$, and then find a value of $k$ for which the vectors are orthogonal with respect to the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + ku_2v_2$.

$$u = (1, 3), \quad v = (2, -1)$$

## Hint

First compute the ordinary dot product, then set $2u_1v_1+ku_2v_2 = 0$ and solve for $k$.

## Solution

The Euclidean dot product is $u\cdot v = 2-3 = -1 \neq 0$, so the vectors are not orthogonal in the usual sense.

For the weighted inner product,

$$\langle u,v\rangle = 2(1)(2)+k(3)(-1) = 4-3k.$$

Setting $4-3k = 0$ gives $k = 4/3$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q108.py` checks both claims.
