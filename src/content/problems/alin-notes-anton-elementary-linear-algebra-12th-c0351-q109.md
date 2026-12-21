---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 109
question_label: "6.2 Exercise 14"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q109.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, show that the vectors are not orthogonal with respect to the Euclidean inner product on $R^2$, and then find a value of $k$ for which the vectors are orthogonal with respect to the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + ku_2v_2$.

$$u = (2, -4), \quad v = (0, 3)$$

## Hint

Compute the dot product, then solve $2u_1v_1+ku_2v_2 = 0$.

## Solution

The Euclidean dot product is $u\cdot v = 0-12 = -12 \neq 0$.

For the weighted inner product,

$$\langle u,v\rangle = 2(2)(0)+k(-4)(3) = -12k,$$

so $k = 0$ makes the vectors orthogonal. (With $k = 0$ the second weight vanishes, which is exactly the degenerate case in which any vector with zero first coordinate is orthogonal to everything.)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q109.py` checks both claims.
