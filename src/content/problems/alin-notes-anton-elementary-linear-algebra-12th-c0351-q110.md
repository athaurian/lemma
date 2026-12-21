---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 110
question_label: "6.2 Exercise 15"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If the vectors $u = (1, 2)$ and $v = (2, -4)$ are orthogonal with respect to the weighted Euclidean inner product

$$\langle u, v\rangle = w_1u_1v_1 + w_2u_2v_2,$$

what must be true of the weights $w_1$ and $w_2$?

## Hint

Substitute the two vectors into the weighted inner product and set it equal to zero.

## Solution

Orthogonality gives

$$w_1(1)(2)+w_2(2)(-4) = 2w_1-8w_2 = 0,$$

so $w_1 = 4w_2$: the first weight must be four times the second. (Both weights must be positive for a genuine inner product, so $w_2 > 0$.)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q110.py` checks the relation.
